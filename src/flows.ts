import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { genkit, z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { v4 as uuidv4 } from 'uuid';

// Garante que o arquivo .env seja carregado mesmo quando executado via `ng serve`
const envFilePath = resolve(process.cwd(), '.env');
if (existsSync(envFilePath) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(envFilePath);
  } catch {
    // Ignora caso já tenha sido carregado
  }
}

export const ai = genkit({
  plugins: [googleAI()],
  model: googleAI.model('gemini-flash-latest', {
    temperature: 0.8,
  }),
});

export const BragInputSchema = z.object({
  definition: z
    .string()
    .describe('Rascunho informal do usuário descrevendo suas realizações e entregas no trabalho.'),
});

export const BragSchema = z.object({
  title: z
    .string()
    .describe('Ação principal + resultado de alto nível (título executivo da conquista).'),
  context: z
    .string()
    .describe('Situação ou problema original. O que estava quebrado, lento ou precisava de melhoria.'),
  actionTaken: z
    .string()
    .describe('Ação técnica ou estratégica passo a passo tomada para resolver o problema.'),
  businessImpact: z
    .string()
    .describe('Qual o impacto de negócio gerado (tempo ganho, redução de falhas, receita, eficiência, etc.).'),
  metrics: z
    .array(
      z
        .string()
        .describe('Métrica individual estritamente quantificável (ex: "50% reduction in latency").'),
    )
    .describe('Apenas dados estritamente quantificáveis. Ex: "50% reduction".'),
  technologiesUsed: z
    .array(
      z
        .string()
        .describe('Nome da tecnologia, linguagem, framework ou plataforma utilizada.'),
    )
    .describe('Ferramentas, linguagens e plataformas mencionadas ou inferidas a partir do relato.'),
});

export const BragOutputSchema = BragSchema.extend({
  id: z.string().describe('Identificador único UUID v4 gerado nativamente para o Brag Document.'),
});

export type BragInput = z.infer<typeof BragInputSchema>;
export type BragData = z.infer<typeof BragSchema>;
export type BragOutput = z.infer<typeof BragOutputSchema>;

export const bragGeneratorFlow = ai.defineFlow(
  {
    name: 'bragGeneratorFlow',
    inputSchema: BragInputSchema,
    outputSchema: BragOutputSchema,
  },
  async (input) => {
    const prompt = `
Você é um "Senior Career Consultant" especialista em Planos de Desenvolvimento Individual (IDP) e avaliações de performance (Performance Reviews) para Engenheiros de Software.

Objetivo:
Transformar o rascunho informal do usuário sobre uma entrega ou realização no trabalho em um "Brag Document" executivo, estruturado e de alto impacto.

Regras obrigatórias:
- Regra 1: Use um tom profissional, objetivo e focado em impacto, sem adjetivos emocionais ou exageros subjetivos.
- Regra 2: Se não existirem métricas exatas no rascunho original, infira a natureza da métrica de forma realista e plausível baseada na ação técnica tomada.
- Regra 3: Siga ESTRITAMENTE o formato do schema JSON definido (BragSchema).
- Regra 4: O output deve respeitar o idioma original do input (se o usuário enviou em português, responda integralmente em português; se enviou em inglês, responda em inglês).

Rascunho informal do usuário:
${input.definition}
`.trim();

    let output: BragData | null = null;
    const candidateModels = [
      googleAI.model('gemini-flash-lite-latest', { temperature: 0.8 }),
      googleAI.model('gemini-flash-latest', { temperature: 0.8 }),
      googleAI.model('gemini-3.8-flash', { temperature: 0.8 }),
      googleAI.model('gemini-3.6-flash', { temperature: 0.8 }),
    ];

    let lastError: unknown;
    for (const model of candidateModels) {
      try {
        const response = await ai.generate({
          model,
          prompt,
          output: { schema: BragSchema },
        });
        output = response.output;
        if (output) {
          break;
        }
      } catch (err: unknown) {
        lastError = err;
        const message = err instanceof Error ? err.message : String(err);
        const isTransientOrUnavailable =
          message.includes('503') ||
          message.includes('UNAVAILABLE') ||
          message.includes('404') ||
          message.includes('429');
        if (!isTransientOrUnavailable) {
          throw err;
        }
      }
    }

    if (!output) {
      if (lastError instanceof Error) {
        throw lastError;
      }
      throw new Error('Falha ao gerar o Brag Document: a IA não retornou um output válido.');
    }

    return {
      ...output,
      id: uuidv4(),
    };
  },
);
