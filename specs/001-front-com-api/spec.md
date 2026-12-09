# Especificação: Front da versão com back-end

**Feature**: `001-front-com-api` | **Criada**: 2026-12-09 | **Status**: Aprovada para implementação
**Fontes**:
- **Fase 2 v2.0** (PDF "Fluxo clínico e prototipagem", 09/12/2026): fluxo, fluxograma, Matriz v1 (seções 3.2 a 3.6). É a fonte absoluta de verdade.
- **Escopo v3.0**: RF01 a RF05, RNF01 a RNF03, critérios de aceitação (seção 3.4) e exclusões (seção 3.3).

## Cenários de usuário e testes

### História 1: Fazer a triagem até o cenário (P1)

Como participante adulto, respondo perfil, sinais e sintomas e fatores de risco no celular, reviso e vejo um cenário de resultado com o aviso de que não é diagnóstico.

**Por que P1**: é o fluxo da demonstração (Fase 2, seções 1.2 e 1.3; RF01 a RF04).

**Teste independente**: com `VITE_MODO_TESTE=false`, percorrer as 6 etapas no celular e chegar a cada um dos três cenários.

**Cenários de aceitação**:
1. **Dado** a tela inicial, **quando** toco "Iniciar triagem", **então** vou para o perfil.
2. **Dado** idade abaixo de 18, **quando** continuo, **então** a triagem é encerrada sem nível de alerta.
3. **Dado** "sim" em dor no peito, **então** aparecem as perguntas da seção 3.3 e a de irradiação; se a dor irradia, aparece o campo de local.
4. **Dado** um campo obrigatório vazio, **quando** toco "Continuar", **então** vejo uma mensagem direta e não avanço.
5. **Dado** a revisão, **então** vejo o resumo em perfil, sintomas e fatores de risco, posso voltar para editar e escolho manualmente verde, amarelo ou vermelho.
6. **Dado** um cenário escolhido, **então** vejo a orientação do nível e os avisos de não diagnóstico e de 192 (SAMU).

### História 2: Descartar tudo (P1)

Como responsável pela LGPD, quero que nenhuma resposta sobreviva ao fim da triagem.

**Teste independente**: depois do resultado, recarregar, usar o Voltar do navegador e inspecionar o armazenamento do navegador: nada das respostas aparece.

**Cenários de aceitação**:
1. **Dado** qualquer etapa, **quando** cancelo, volto ao início, inicio outra triagem ou fecho a página, **então** as respostas somem.
2. **Dado** qualquer momento, **então** nada é gravado em `localStorage`, `sessionStorage`, cookies ou URL.

### História 3: Testar a matriz pela API (P2, só equipe)

Como integrante da equipe, com `VITE_MODO_TESTE=true`, envio respostas fictícias da revisão para a `triagem-api` e vejo o nível devolvido com todos os avisos.

**Teste independente**: com a API local na porta 3000, enviar os casos CT01 a CT18 do `triagem-api` e comparar o nível mostrado.

**Cenários de aceitação**:
1. **Dado** `VITE_MODO_TESTE=false`, **então** o botão de envio não existe.
2. **Dado** o modo teste, **quando** envio, **então** vejo "Enviando...", e depois nível, orientação, critérios e **todos** os textos de `avisos`.
3. **Dado** a API fora do ar, **então** vejo "Não foi possível falar com o servidor de teste. Tente de novo." e as respostas continuam na tela.
4. **Dado** `elegivel: false`, **então** vejo a tela de encerramento sem nível.

### Casos de borda

- Idade exatamente 18 segue; 17 encerra.
- Resposta "Não sei" é aceita onde a seção 3.2 prevê.
- Tela estreita (320px) sem rolagem horizontal.
- Faixa "Versão de teste. Não use para diagnóstico." em todas as etapas.

## Requisitos

### Funcionais

- **FR-001**: Seis etapas: inicial, perfil, sinais e sintomas, fatores de risco, revisão, resultado. (Fase 2, 1.2)
- **FR-002**: Coletar os campos da seção 3.2 da Fase 2 com as opções exatas de resposta. (RF01)
- **FR-003**: Perguntas da dor e de irradiação só quando há dor no peito; local só quando irradia. (Regra 3.5.3)
- **FR-004**: Bloquear avanço com campo obrigatório vazio, com mensagem direta. (Fase 2, 1.3; regra 3.5.2)
- **FR-005**: Menor de 18 anos: encerrar sem nível. (Regra 3.5.1)
- **FR-006**: Revisão com resumo, edição e escolha manual de cenário. (Fase 2, 1.2 etapa 05)
- **FR-007**: Resultado verde, amarelo ou vermelho com orientação e avisos. (RF02, RF03, RF04, RNF03)
- **FR-008**: Respostas só no estado do React; descarte ao fim, ao cancelar, ao reiniciar e ao sair. (RNF02, regra 3.5.8)
- **FR-009**: Envio para a API só com `MODO_TESTE`, mostrando todos os `avisos` devolvidos. (RF05, RNF03)
- **FR-010**: Layout para celular a partir de 320px, seguindo as regras visuais da constituição. (RNF01)

### Entidades

- **Respostas** e **ResultadoTriagem**: tipos em `src/tipos.ts`, cópia do contrato do `triagem-api`.
- **Etapa**: `'inicio' | 'perfil' | 'sintomas' | 'fatores' | 'revisao' | 'resultado' | 'encerrado'`.

## Critérios de sucesso

- **SC-001**: Triagem concluída em poucos minutos por quem nunca viu o app (issue #18). (Escopo 3.4, Usabilidade)
- **SC-002**: Fluxo completo sem erro em pelo menos 3 modelos de celular (issue #17).
- **SC-003**: Nenhum dado no navegador depois da triagem (issue #16). (Escopo 3.4, Privacidade)
- **SC-004**: Todas as telas de resultado com o aviso de não diagnóstico. (Escopo 3.4, Transparência)

## Fora do escopo

Classificação automática para participantes, login, histórico, analytics, PWA, aplicativo nativo, qualquer requisição de rede além da `triagem-api` em modo teste (Escopo 3.3).

## Clarificações

### Sessão 2026-12-09

- P: O participante vê o nível calculado pela API? → R: Não. Vê só o cenário escolhido manualmente na revisão; o nível da API aparece só no modo teste (Fase 2, 1.4).
- P: Quais opções de sexo? → R: A Fase 2 só diz "opções disponíveis no formulário". A equipe fechou a lista na issue #6 em 09/12/2026: Masculino, Feminino e Prefiro não dizer. O campo é obrigatório e não muda o nível (a matriz só exige texto preenchido).
- P: O texto de cada cenário vem de onde? → R: Da coluna "Orientação proposta" da tabela 3.4, mais o aviso de não diagnóstico e 192.
- P: Ligar o modo teste em produção? → R: Não. Produção com `VITE_MODO_TESTE=false`; testes em preview ou local (issue #15).
- P: Pode usar biblioteca de componentes ou de estado? → R: Não. React com `useState` resolve seis etapas; CSS próprio com os tokens de `src/index.css`.
- P: Precisa funcionar sem internet? → R: Não nesta versão; é requisito opcional só do plano B.
