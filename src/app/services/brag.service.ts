import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';

export interface BragApiResponse {
  id: string;
  title: string;
  context: string;
  actionTaken: string;
  businessImpact: string;
  metrics: string[];
  technologiesUsed: string[];
}

export interface Brag {
  id: string;
  title: string;
  context: string;
  actionTaken: string;
  businessImpact: string;
  metrics: string[];
  technologiesUsed: string[];
  titulo: string;
  contexto: string;
  acaoTomada: string;
  impacto: string;
  metricas: string[];
  tecnologias: string[];
  promptOriginal?: string;
  criadoEm: string;
}

@Injectable({
  providedIn: 'root',
})
export class BragService {
  private readonly http = inject(HttpClient);

  readonly brags = signal<Brag[]>([
    {
      id: '1',
      title: 'Orquestração de Agentes de IA com Genkit e MCP em Produção',
      context:
        'O time enfrentava gargalos manuais na triagem de incidentes técnicos e consolidação de logs distribuídos, aumentando o tempo de resposta em horários de pico.',
      actionTaken:
        'Desenvolvimento de um fluxo estruturado no Firebase Genkit integrado via Model Context Protocol (MCP) com validação rigorosa em Zod para classificar logs e sugerir diagnósticos automatizados.',
      businessImpact:
        'Automação do diagnóstico inicial em produção, reduzindo drasticamente o tempo de recuperação de incidentes críticos e liberando horas de engenharia sênior.',
      metrics: [
        'Redução de 68% no MTTR (Mean Time to Resolution)',
        'Economia de ~18 horas semanais da equipe de engenharia sênior',
        '99.4% de precisão na classificação de severidade dos alertas',
      ],
      technologiesUsed: ['Angular 21', 'Genkit', 'MCP', 'TypeScript', 'Gemini Flash', 'Tailwind CSS'],
      titulo: 'Orquestração de Agentes de IA com Genkit e MCP em Produção',
      contexto:
        'O time enfrentava gargalos manuais na triagem de incidentes técnicos e consolidação de logs distribuídos, aumentando o tempo de resposta em horários de pico.',
      acaoTomada:
        'Desenvolvimento de um fluxo estruturado no Firebase Genkit integrado via Model Context Protocol (MCP) com validação rigorosa em Zod para classificar logs e sugerir diagnósticos automatizados.',
      impacto:
        'Automação do diagnóstico inicial em produção, reduzindo drasticamente o tempo de recuperação de incidentes críticos e liberando horas de engenharia sênior.',
      metricas: [
        'Redução de 68% no MTTR (Mean Time to Resolution)',
        'Economia de ~18 horas semanais da equipe de engenharia sênior',
        '99.4% de precisão na classificação de severidade dos alertas',
      ],
      tecnologias: ['Angular 21', 'Genkit', 'MCP', 'TypeScript', 'Gemini Flash', 'Tailwind CSS'],
      promptOriginal:
        'Criei um agente com Genkit e MCP que analisa logs de erro automaticamente e diminuiu o tempo de resolução de chamados em quase 70%.',
      criadoEm: 'Hoje',
    },
  ]);

  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  generateBrag(definition: string): void {
    const trimmedDefinition = definition.trim();
    if (!trimmedDefinition || this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.http.post<BragApiResponse>('/api/brag/', { definition: trimmedDefinition }).subscribe({
      next: (response) => {
        const newBrag: Brag = {
          id: response.id,
          title: response.title,
          context: response.context,
          actionTaken: response.actionTaken,
          businessImpact: response.businessImpact,
          metrics: response.metrics ?? [],
          technologiesUsed: response.technologiesUsed ?? [],
          titulo: response.title,
          contexto: response.context,
          acaoTomada: response.actionTaken,
          impacto: response.businessImpact,
          metricas: response.metrics ?? [],
          tecnologias: response.technologiesUsed ?? [],
          promptOriginal: trimmedDefinition,
          criadoEm: 'Agora mesmo',
        };

        this.brags.update((current) => [newBrag, ...current]);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erro ao gerar conquista via API:', err);
        const serverDetail = err?.error?.details || err?.error?.error;
        this.error.set(
          serverDetail
            ? `Não foi possível destilar sua conquista: ${serverDetail}`
            : 'Não foi possível destilar sua conquista no momento. Verifique se o servidor foi reiniciado.',
        );
        this.loading.set(false);
      },
    });
  }

  getBragById(id: string): Brag | undefined {
    return this.brags().find((brag) => brag.id === id);
  }
}
