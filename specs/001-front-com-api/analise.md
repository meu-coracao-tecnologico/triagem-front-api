# Análise de consistência: Front da versão com back-end

**Data**: 2026-12-09 | **Artefatos**: constituição, [spec.md](spec.md), [plan.md](plan.md), [tasks.md](tasks.md), código na `main`

## Achados

| ID | Categoria | Gravidade | Onde | Resumo | Ação |
|---|---|---|---|---|---|
| F1 | Subespecificação | MÉDIA | spec, Clarificações | Opções de sexo não estão na Fase 2 ("opções disponíveis no formulário") | Fechar a lista na issue #6; não afeta a classificação |
| F2 | Estrutura | BAIXA | plan | `src/telas/`, `src/componentes/` e `src/textos.ts` ainda não existem | Criados nas tarefas T004 a T012 |
| F3 | Dependência externa | MÉDIA | T017 | Publicação depende da API publicada | Ordem registrada em tasks |
| F4 | Herdado da matriz | ALTA | modo teste | Ver A1 do `triagem-api`: sintoma isolado sem dor dá verde | Nada a fazer no front; só mostra o que a API devolve |

## Cobertura de requisitos

| Requisito | Tarefas |
|---|---|
| FR-001, FR-002 | T006 a T012 |
| FR-003 | T009 |
| FR-004 | T004, T007 a T010 |
| FR-005 | T007 |
| FR-006 | T011 |
| FR-007 | T012 |
| FR-008 | T005, T013, T014 |
| FR-009 | T015, T016 |
| FR-010 | T003, T019 |
| SC-001 a SC-004 | T018 a T020, T012, T016 |

## Constituição

Sem violações. Nenhuma tarefa adiciona storage, rede além da API ou biblioteca nova.

## Métricas

Requisitos funcionais: 10 · Critérios de sucesso: 4 · Tarefas: 23 (1 concluída) · Requisitos sem tarefa: 0 · Achados críticos: 0
