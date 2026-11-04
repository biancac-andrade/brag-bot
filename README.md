# ⚡ Brag-Bot | Pós IA UNIPDS

O **Brag-Bot** é uma aplicação web Full-Stack (com arquitetura Micro-BFF via Angular SSR) que utiliza Inteligência Artificial Generativa (**Firebase Genkit** + **Google Gemini**) para transformar rascunhos informais de entregas do dia a dia de Engenheiros de Software em **Brag Documents** executivos, estruturados e orientados a impacto.

Desenvolvido durante o **Módulo 5 da Pós-Graduação em Engenharia de IA Aplicada da UNIPDS**, o projeto demonstra na prática o desenvolvimento guiado por especificações (*Spec-Driven Development*), uso de **Model Context Protocol (MCP)** e integração segura entre frontend reativo e fluxos estruturados de IA.

---

## 🎯 Objetivo do Projeto

Muitas vezes, pessoas desenvolvedoras resolvem problemas técnicos complexos, otimizam arquiteturas e geram grande valor para o negócio, mas têm dificuldade em documentar essas realizações em linguagem executiva para **Avaliações de Desempenho (*Performance Reviews*)**, **Planos de Desenvolvimento Individual (IDP)** ou atualizações de currículo/LinkedIn.

O objetivo do **Brag-Bot** é atuar como um **Consultor Sênior de Carreira**:
1. Receber um relato simples e informal sobre uma tarefa realizada.
2. Destilar esse relato em um documento estruturado contendo **Título Executivo**, **Contexto/Problema**, **Ação Técnica Tomada**, **Impacto de Negócio**, **Métricas Quantificáveis** e **Tecnologias Utilizadas**.

---

## ✅ O que é possível fazer

- **Destilar Conquistas com IA Real**: Enviar um relato informal (em português, inglês ou outro idioma) e receber em segundos um Brag Document estruturado no mesmo idioma do input.
- **Inferência Inteligente de Métricas e Stack**: Caso o relato bruto não contenha números exatos, o fluxo de IA infere indicadores plausíveis baseados na ação técnica e identifica automaticamente as tecnologias envolvidas.
- **Visualização em Dashboard**: Listar todas as conquistas geradas na sessão em cards estilizados com a identidade visual da **Pós IA UNIPDS**.
- **Inspeção Detalhada (`/detail/:id`)**: Clicar em qualquer card para abrir uma visualização executiva completa com Contexto, Ação Técnica, Impacto de Negócio, Métricas, Tecnologias e o Input Original.
- **Inspeção e Debug via Genkit Developer UI**: Testar o fluxo `bragGeneratorFlow` isoladamente, visualizar traces, tokens, latência e validar schemas JSON na interface oficial do Genkit.

---

## ⚠️ O que NÃO é possível fazer (Limitações Atuais)

- **Persistência em Banco de Dados**: As conquistas geradas ficam armazenadas em memória reativa no cliente (`Angular Signals`). Ao atualizar a página (`F5`) ou fechar o navegador, as conquistas criadas na sessão não ficam salvas em banco de dados.
- **Autenticação de Usuários**: Não há sistema de login ou perfis individuais.
- **Edição ou Exclusão de Cards**: Os Brag Documents gerados são somente leitura após a destilação.
- **Exportação Nativa (PDF/Markdown)**: Ainda não há botão de download direto para PDF, embora o conteúdo na tela de detalhes esteja formatado e pronto para cópia.

---

## 🌐 Hospedagem (Status de Deploy)

- **Status atual**: **Não hospedado em nuvem pública (Execução Local).**
- O projeto foi arquitetado para rodar localmente integrando o servidor Node/Express do Angular SSR com a API do Google Gemini através de variáveis de ambiente locais (`.env`).
- Por utilizar **Angular SSR (`@angular/ssr`)** com Express (`src/server.ts`), ele já está pronto para deploy futuro em plataformas como **Firebase App Hosting**, **Google Cloud Run** ou **Vercel** (bastando configurar a variável `GOOGLE_API_KEY` no ambiente de produção).

---

## 🛠️ Tecnologias, Frameworks e Linguagens

| Camada | Tecnologia / Framework | Papel no Projeto |
| :--- | :--- | :--- |
| **Linguagem** | **TypeScript (~5.9)** | Tipagem estática ponta a ponta (Frontend, Servidor SSR e Schemas da IA). |
| **Frontend** | **Angular 21** | Componentes Standalone, Signals (`signal`, `computed`), roteamento lazy-loaded e controle de fluxo moderno (`@if`, `@for`). |
| **Estilização** | **Tailwind CSS v4** | Estilização utilitária implementando a identidade visual neon/dark da Pós IA UNIPDS (`Space Grotesk`, `Agdasima`, `Roboto Mono`). |
| **Backend (Micro-BFF)** | **Angular SSR + Express 5** | Servidor Node.js (`src/server.ts`) que expõe o endpoint seguro `POST /api/brag/`, protegendo a chave de API do Gemini no servidor. |
| **Orquestração de IA** | **Firebase Genkit (`^1.44.0`)** | Definição do fluxo `bragGeneratorFlow` (`ai.defineFlow`), prompts estruturados e observabilidade local. |
| **Modelo de IA (LLM)** | **Google Gemini (`@genkit-ai/google-genai`)** | Geração de conteúdo estruturado com `gemini-flash-latest` / `gemini-flash-lite-latest`. |
| **Validação de Dados** | **Zod** | Definição estrita dos schemas de entrada (`BragInputSchema`) e saída (`BragSchema` / `BragOutputSchema`) garantindo JSON válido da LLM. |

---

## 🤖 Qual foi o papel da IA neste projeto?

A Inteligência Artificial atuou em **duas frentes fundamentais**:

### 1. IA no Produto (Runtime)
No coração da aplicação está o fluxo **`bragGeneratorFlow`** (`src/flows.ts`), orquestrado pelo **Firebase Genkit** com o modelo **Gemini**. A IA assume a persona de um *Senior Career Consultant* especialista em Planos de Desenvolvimento Individual (IDP), aplicando regras de engenharia de prompt e *Structured Outputs* (via Zod) para garantir que um texto livre do usuário seja sempre convertido em um objeto JSON rigorosamente tipado.

### 2. IA no Desenvolvimento (Engenharia Assistida via Agente & MCPs)
O projeto foi construído em pareamento com agente de IA seguindo uma abordagem **Spec-Driven (Guiada por Especificações)** e conectada a servidores **MCP (Model Context Protocol)**:
- **Playwright MCP**: Utilizado para acessar a página oficial da [Pós em Engenharia de IA da UNIPDS](https://unipds.com.br/org-pos-ia/) e extrair automaticamente a paleta de cores exata (`#04090a`, `#061517`, `#d6ff00`, `#00fffe`), gradientes e tipografia (`Agdasima`, `Space Grotesk`, `Roboto Mono`).
- **Angular CLI MCP**: Consultado para garantir todas as boas práticas modernas do Angular 21 (Standalone Components, `ChangeDetectionStrategy.OnPush`, Signals, `provideHttpClient(withFetch())`).
- **Genkit MCP**: Consultado para validar a sintaxe oficial da versão instalada do Genkit (`ai.defineFlow`, `ai.generate`, `output: { schema }` e configuração do plugin `googleAI`).

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** `v20.19+` ou `v22+` / `v24+` instalado.
- **npm** `v10+` ou `v11+`.
- Uma chave de API do Google Gemini ([Google AI Studio](https://aistudio.google.com/apikey)).

### 1. Instalar as dependências
Na raiz do projeto, execute:
```bash
npm install
```

### 2. Configurar as variáveis de ambiente (`.env`)
Crie um arquivo `.env` na raiz do projeto com a sua chave da API do Google Gemini:
```env
GOOGLE_API_KEY=sua_chave_de_api_aqui
```

### 3. Executar a aplicação completa (Frontend + Micro-BFF)
Para subir o servidor de desenvolvimento do Angular com o endpoint `/api/brag/` ativo:
```bash
npm start
# ou diretamente:
ng serve
```
Acesse no navegador: **`http://localhost:4200/`**

### 4. Executar a Developer UI do Genkit (Opcional)
Para inspecionar e testar o fluxo `bragGeneratorFlow` diretamente no painel de desenvolvedor do Genkit:
```bash
npm run genkit:ui
```
*(Requer a CLI do Genkit instalada globalmente: `npm install -g genkit-cli`)*.

### 5. Gerar Build de Produção e Executar via SSR
Para validar a compilação completa (Browser + Server SSR):
```bash
npm run build
npm run serve:ssr:brag-bot
```
O servidor Express de produção ficará disponível em `http://localhost:4000/`.
