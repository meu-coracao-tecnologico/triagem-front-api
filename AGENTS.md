# triagem-front-api

Front em React + TypeScript (Vite) da versão com back-end. Spec: `specs/001-front-com-api/`.

> **Tier**: 2 (front com chamada a API própria, só em modo teste) · **Entrega**: 18/12/2026 · Somente para teste, não emite diagnóstico.

## Comandos de verificação

```bash
npm ci
npm run lint                    # oxlint; aviso também reprova
npm run format                  # formata com Prettier (aspas simples, 100 colunas; .md fica de fora)
npm run format:check            # só confere a formatação
npm test                        # todos
npx vitest run src/api.test.ts  # um arquivo
npm run build                   # checa tipos e gera dist/
npm run dev                     # http://localhost:5173
```
O CI (`testes.yml`) confere formatação, lint, testes e build a cada push na `main` e em todo PR. Depois de cada deploy de produção na Vercel, o `smoke.yml` confere https://triagem-front-api.vercel.app (a página e o JavaScript carregam); também dá para rodar à mão na aba Actions.

## Armadilhas

- **Fonte de verdade**: PDF da Fase 2 v2.0 e escopo v3.0, resumidos em `.specify/memory/constitution.md` e `specs/`. Não crie nem "melhore" regra clínica; lacuna vira pergunta na issue, não código.
- **Aviso em todo resultado**: nunca remova nem encurte os avisos de não diagnóstico, de 192 (SAMU) e de matriz sem validação.
- **Nada é guardado**: sem banco, `localStorage`, `sessionStorage`, cookies, URL ou `console.log` com respostas.
- **Resultado automático só como teste**: o link oficial mostra o nível da API em modo teste (PM-03, 11/12/2026); o resultado sempre leva todos os avisos e nunca é diagnóstico.
- **Modo teste**: o envio à API só existe com `VITE_MODO_TESTE=true`. A produção usa `true` desde 11/12/2026.
- **`src/tipos.ts` é cópia** do contrato do `triagem-api`; não invente campo.
- **Visual**: paleta, tipografia e marca vêm do guia de design em `docs/`; regras fixas na constituição (sem sombra, sem gradiente, sem emoji, raio até 4px, espaçamento múltiplo de 8px, hover de 120ms sem scale, focus com outline de 2px).
- **Sem router e sem biblioteca de estado ou UI**: a etapa é um `useState` no `App.tsx`.

## Como trabalhar

1. Leia a constituição e o `tasks.md` da feature em `specs/`. Escolha **uma** tarefa ou issue aberta.
2. Rode os comandos de verificação acima antes de mudar algo. Se já falham, conserte isso primeiro.
3. Branch `issue-NUMERO`. Escreva o teste que falha, depois o código.
4. Não afrouxe nem apague teste para passar. Se o teste parece errado, pare e pergunte na issue.
5. Nada fora do spec: rota, campo, dependência ou tela nova só com issue.
6. Fim: verificação verde, `[x]` na tarefa do `tasks.md`, commit em Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`), PR com `Closes #NUMERO`. Outra pessoa revisa.
7. Duas tentativas falhas na mesma coisa: pare, limpe o contexto e recomece com o que aprendeu.
