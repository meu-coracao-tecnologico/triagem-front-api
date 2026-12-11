# Tarefas: Front da versão com back-end

**Entrada**: [spec.md](spec.md), [plan.md](plan.md) | **Data**: 2026-12-09

Formato: `[ID] [P?] [História] Descrição (issue)`. `[P]` pode correr em paralelo. Marque `[x]` só depois de verificar.

## Fase 1: Base

- [x] T001 Projeto Vite + React + TS, `src/config.ts`, `src/tipos.ts`, `src/api.ts` com teste, CI
- [x] T002 Registrar a versão com back-end no controle de mudanças em `docs/controle-de-mudancas.md` (#1)
- [ ] T003 [P] Guia de design (`docs/guia-de-design.md`) com tokens em `src/index.css` e `src/tokens.ts` (#2, PR #22)
- [x] T004 [P] Componentes `Botao`, `PerguntaOpcoes`, `CampoNumero`, `MensagemErro` em `src/componentes/`, estilos em `src/estilos.css` (#3)
- [x] T005 Tipo `Etapa` (`src/etapas.ts`), estado de `etapa` e `respostas`, `limparTudo()` e `Moldura` das telas em `src/App.tsx` (#4)

## Fase 2: Triagem até o cenário (História 1, P1)

Animações e layout de cada tela seguem as seções 7 e 8 do guia: stop motion a 12 quadros por segundo, nada se mexe com movimento reduzido, e a tela "Triagem encerrada" tem o texto centralizado.

- [x] T006 [P] [US1] Tela inicial em `src/telas/Inicio.tsx` (#5)
- [x] T007 [P] [US1] Perfil com encerramento para menores de 18 em `src/telas/Perfil.tsx` e `Encerrado.tsx` (#6)
- [x] T008 [US1] Sinais e sintomas: perguntas gerais em `src/telas/Sintomas.tsx` (#7)
- [x] T009 [US1] Perguntas condicionais da dor, irradiação e local em `src/telas/Sintomas.tsx` (#8)
- [x] T010 [P] [US1] Fatores de risco em `src/telas/Fatores.tsx` (#9)
- [x] T011 [US1] Revisão com resumo, edição e escolha manual do cenário em `src/telas/Revisao.tsx`; botões de cenário inteiros na cor (guia, seções 7 e 8) (#10)
- [x] T012 [US1] Resultado dos cenários com orientação e avisos em `src/telas/Resultado.tsx`, ocupando a tela inteira na cor do cenário (guia, seções 7 e 8) (#12)

## Fase 3: Descarte (História 2, P1)

- [x] T013 [US2] Limpar ao cancelar, reiniciar, voltar ao início e em `pagehide`; Voltar do navegador sem respostas antigas (#14)
- [x] T014 [US2] Teste: nada de storage, cookie, URL, console ou rede fora de `src/api.ts` no código (`src/privacidade.test.ts`), e fluxo conferido no navegador (#14)

## Fase 4: Modo teste da equipe (História 3, P2)

- [x] T015 [US3] Botão "Enviar para a API (teste da equipe)" só com `MODO_TESTE`, estado "Enviando..." e mensagem de erro (#11)
- [x] T016 [US3] Resultado do modo teste com nível, orientação, critérios e todos os `avisos` (#13)

## Fase 5: Publicação e qualidade

- [x] T017 Publicar na Vercel com `VITE_MODO_TESTE=false`; testes da equipe com `true` rodam localmente, porque o CORS da API bloqueia o preview (#15)
- [x] T018 [P] Checklist LGPD e plano de testes em `docs/plano-de-testes.md` (#16)
- [ ] T019 [P] Testes em pelo menos 3 modelos de celular (#17)
- [ ] T020 [P] Teste de usabilidade mobile (#18)
- [ ] T021 Documentação de limitações e riscos (#19): `docs/limitacoes-e-riscos.md`; falta o resultado dos testes em celulares e de usabilidade
- [ ] T022 Relatório final e termo de encerramento (#20)
- [ ] T023 Ensaio geral e apresentação (#21)
- [x] T024 Prettier no CI e lint sem aviso, com os comandos no AGENTS.md e no README (#45)

## Dependências

- T003 a T005 antes da Fase 2. T005 antes de T013.
- T011 antes de T012 e T015. T015 antes de T016.
- T017 depende da issue #2 do `triagem-api` (API publicada).
- T019 e T020 dependem de T017.

