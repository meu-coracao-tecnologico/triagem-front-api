# Plano de implementação: Front da versão com back-end

**Feature**: `001-front-com-api` | **Data**: 2026-12-09 | **Spec**: [spec.md](spec.md)

## Resumo

SPA em React + TypeScript (Vite) com as seis etapas da Fase 2. Estado só em memória no `App.tsx`. O cliente da API (`src/api.ts`) já existe e só é usado com `MODO_TESTE`. Deploy na Vercel.

## Contexto técnico

- **Linguagem**: TypeScript, React 19, Vite; Node.js 20+
- **Dependências**: só `react` e `react-dom` em produção
- **Armazenamento**: nenhum (estado do React)
- **Testes**: Vitest; lint com oxlint; `npm run build` checa os tipos
- **Plataforma**: Vercel (preset Vite); variáveis `VITE_API_URL` e `VITE_MODO_TESTE`
- **Restrições**: celular primeiro (320px), regras visuais da constituição
- **Design**: paleta, tipografia, layout e marca vêm do guia de design e branding em `docs/`; este plano não define cores nem fontes

## Checagem da constituição

| Princípio | Como o plano atende |
|---|---|
| I. Fase 2 é a fonte | Perguntas, opções e textos copiados das seções 1.2, 3.2, 3.3 e 3.4 |
| II. Não é diagnóstico | Faixa de teste em todas as etapas e avisos em todo resultado |
| III. Resultado automático só como teste | Nível da API com todos os `avisos`; cenários manuais seguem na revisão |
| IV. Nada é guardado | `useState` + `limparTudo()`; nada de storage, cookie ou URL |
| V. Simples | Sem router, sem biblioteca de estado ou de UI |
| VI. Teste antes | Testes do cliente da API e do descarte |
| VIII. Modo teste | Botão de envio só com `MODO_TESTE` |
| VII. Visual | Tokens do guia em `docs/` aplicados em `src/index.css`; revisão visual em cada PR |

Resultado: sem violações.

## Estrutura

```
src/main.tsx         entrada
src/App.tsx          etapa atual, respostas e limparTudo()
src/telas/           uma tela por etapa (Inicio, Perfil, Sintomas, Fatores, Revisao, Resultado, Encerrado)
src/componentes/     Pergunta, OpcoesSimNao, Botao, FaixaTeste, Avisos
src/config.ts        API_URL e MODO_TESTE
src/tipos.ts         contrato com a triagem-api
src/api.ts           enviarTriagem()
src/index.css        tokens
```

## Decisões

- **Sem router**: a etapa é um estado; não existe URL por etapa, o que também evita respostas na URL.
- **Textos clínicos em um só lugar** (`src/textos.ts`), copiados da Fase 2, para revisão fácil.
- **Contrato copiado, não compartilhado**: `src/tipos.ts` replica o tipo da API; mudança lá exige mudança aqui no mesmo dia.

## Verificação

```bash
npm ci && npm run lint && npm test && npm run build
npm run dev   # http://localhost:5173 ; modo teste: VITE_MODO_TESTE=true no .env.local e a API na porta 3000
```
