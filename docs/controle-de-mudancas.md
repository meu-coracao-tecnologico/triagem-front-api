# Controle de mudanças

Registro dos pedidos de mudança do projeto *Meu Coração é Tecnológico*, conforme a seção 3.8 do Documento de Escopo: o Gerente de Projeto (Daniel) registra cada pedido, a equipe avalia o impacto em prazo e esforço, e a mudança só entra depois da aprovação do docente orientador.

**Indicador:** taxa de mudança de escopo, o percentual de requisitos alterados depois da versão aprovada do escopo. A linha de base é a versão 3.0 (09/12/2026). Até 09/12/2026 nenhum requisito mudou depois dela: taxa de 0%.

| Pedido | Data | Resumo | Situação |
|---|---|---|---|
| PM-01 | 09/12/2026 | Saída da Enfermagem: Matriz v1 só como meio de teste | Submetido ao docente com o escopo v3.0; docente ciente |
| PM-02 | 09/12/2026 | Versão com back-end, mantendo a original como plano B | Submetido ao docente com o escopo v3.0; docente ciente |
| PM-03 | 11/12/2026 | Link oficial mostra o resultado automático em modo teste | Aplicado em 11/12/2026; falta comunicar ao docente |

## PM-01: Matriz v1 só como meio de teste

- **Origem:** a equipe de Enfermagem deixou o projeto e toda aprovação clínica foi retirada.
- **Mudança:** a Matriz de Decisão v1 deixa de classificar participantes e passa a ser usada só em testes da equipe, com respostas fictícias. O participante vê apenas cenários demonstrativos escolhidos manualmente, sempre com o aviso de que não é diagnóstico.
- **Requisitos afetados:** RF02, RF03 e RF04 passam a ser exibidos por cenário escolhido à mão; RNF03 (transparência) entra no escopo.
- **Impacto no prazo:** nenhum. A entrega final continua em 18/12/2026.
- **Impacto no esforço:** baixo. A validação clínica sai do cronograma; entram os avisos em todas as telas e respostas.
- **Fonte de verdade:** o documento da Fase 2 (v2.0) para regras e fluxo.

## PM-02: Versão com back-end

- **Origem:** decisão da equipe em 09/12/2026 de ter um motor de testes da Matriz v1 no servidor.
- **Mudança:** o projeto passa a ter duas versões:
  - **Original (plano B):** `triagem-front-` e `triagem-motor`, só no navegador. Continua pronta caso o back-end não seja aceito.
  - **Com back-end:** `triagem-front-api` (React + TypeScript) e `triagem-api` (funções da Vercel em TypeScript), publicadas na Vercel.
- **Requisitos afetados:** RF05 (motor de testes) entra no escopo; RNF02 passa a valer também para o back-end, que não guarda nem registra as respostas.
- **Limites:** a API só classifica respostas fictícias da equipe, com `modoTeste: true` e os avisos em toda resposta. Na produção, o front publicado tem o modo teste desligado (`VITE_MODO_TESTE=false`) e não envia nada à API.
- **Impacto no prazo:** nenhum na data final (18/12/2026). O back-end ocupa a semana de provas N2 (07 a 11/12), já reservada a correções e ao back-end de testes.
- **Impacto no esforço:** médio. Dois repositórios novos, testes automatizados da matriz e da API, e deploy na Vercel.
- **Riscos novos e resposta:**
  - Back-end guardar respostas por engano (logs, cache ou banco): API sem banco, sem registro do conteúdo das requisições e com um teste que confirma isso.
  - Participante tomar o resultado como diagnóstico: aviso fixo, cenários manuais e Matriz v1 restrita a testes.
  - Back-end não aceito ou atrasado: a versão original segue como plano B.

## PM-03: Resultado automático no link oficial

- **Origem:** decisão da equipe em 11/12/2026.
- **Mudança:** o link oficial (https://meu-coracao-tecnologico.vercel.app) passa a rodar com `VITE_MODO_TESTE=true`. Depois da revisão, o participante pode enviar as respostas à `triagem-api` e ver o nível calculado pela Matriz v1. Os cenários manuais continuam na revisão.
- **Revoga em parte:** o PM-01 (participante via só cenários manuais) e o limite do PM-02 (produção sem envio à API).
- **Requisitos afetados:** RF02, RF03 e RF04 voltam a ser exibidos pelo nível calculado; RNF03 continua: todo resultado mostra o aviso de teste, o de não diagnóstico, o de matriz sem validação e o 192.
- **Impacto no prazo:** nenhum. A tela de resultado do modo teste já existia.
- **Impacto no esforço:** baixo. Variáveis na Vercel e a API aceitando os dois endereços do front (`triagem-api` PR #13).
- **Riscos e resposta:**
  - Participante tomar o nível como diagnóstico: faixa de teste, rótulo "Modo teste da equipe" e os três avisos em todo resultado.
  - O texto do aviso da matriz ainda diz que ela serve para testes da equipe com respostas fictícias; mudar o texto é decisão da equipe.
  - Voltar atrás: `VITE_MODO_TESTE=false` e novo deploy.

## Comunicação ao docente

O escopo v3.0, que descreve as duas mudanças, foi submetido ao docente orientador em 09/12/2026. O docente já sabe que a versão com back-end é só para teste e não emite diagnóstico (confirmado pelo Pedro em 09/12/2026).

| Data | Quem confirmou | Situação |
|---|---|---|
| 09/12/2026 | Pedro | Docente ciente de que a versão com back-end é só para teste e não emite diagnóstico |
