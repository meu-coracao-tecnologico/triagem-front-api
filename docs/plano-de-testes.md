# Plano de testes e checklist LGPD

Plano de testes da versão com back-end (`triagem-front-api` e `triagem-api`) do *Meu Coração é Tecnológico*. Segue os critérios de aceitação da seção 3.4 do Documento de Escopo e as regras do documento da Fase 2 (v2.0), que é a fonte de verdade.

Toda execução é feita com **respostas fictícias**. Nenhum teste usa dados de uma pessoa real.

## 1. Tipos de teste e critério de aprovação

| Tipo | O que confere | Como roda | Aprovado quando |
|---|---|---|---|
| Funcional automático | Componentes, telas, validação, limpeza das respostas e chamada à API | `npm test` no `triagem-front-api` (Vitest), no CI a cada PR | 100% dos testes passam no CI da `main` |
| Matriz v1 | Nível de cada caso de teste (CT01 a CT18) | `npm test` no `triagem-api` e `node --test` no `triagem-motor` | 100% dos casos com o nível esperado nos dois repositórios (escopo 3.4, Classificação) |
| Funcional manual | Fluxo completo da seção 3 deste plano no navegador | Pessoa da equipe, modo celular de 320px e celular real | Todos os casos CF passam, sem tela quebrada nem rolagem lateral |
| Usabilidade | Participante consegue chegar ao resultado sozinho | Teste com colegas no celular, sem ajuda (issue #18) | Fluxo concluído em poucos minutos em pelo menos 3 modelos de celular (escopo 3.4, Usabilidade; issue #17) |
| Segurança e privacidade | Checklist LGPD da seção 2 | Teste automático `src/privacidade.test.ts` e conferência manual nas ferramentas do navegador | Todos os itens marcados; qualquer item falho bloqueia a entrega (escopo 3.4, Privacidade) |
| Transparência | Avisos de não diagnóstico, 192 e matriz sem validação | Testes automáticos de tela e da API e conferência visual | Avisos em todo resultado e em toda resposta da API (escopo 3.4, Transparência) |

## 2. Checklist LGPD e privacidade

Conferir no endereço publicado (https://triagem-front-api.vercel.app), percorrendo o fluxo inteiro com respostas fictícias, com as ferramentas do navegador abertas.

**No front**

- [ ] **Sem armazenamento:** aba Application (Aplicativo), seções Local Storage, Session Storage e IndexedDB vazias depois do fluxo. Também coberto por `src/privacidade.test.ts`, que reprova o código que usar storage.
- [ ] **Sem cookies:** aba Application, seção Cookies vazia para o endereço do front.
- [ ] **Sem analytics:** aba Network (Rede) sem pedidos a Google Analytics, Vercel Analytics, pixels ou qualquer outro serviço.
- [ ] **Nenhuma requisição além da API de teste:** aba Network mostra só arquivos do próprio endereço do front. Com o modo teste desligado (produção), nenhum pedido à `triagem-api`. No modo teste local, só `POST /api/triagem` para a API.
- [ ] **Respostas fora da URL:** o endereço não muda durante o fluxo (sem `?idade=` ou parecido).
- [ ] **Nada no console:** aba Console sem respostas impressas. Também coberto por `src/privacidade.test.ts`.
- [ ] **Respostas apagadas:** ao cancelar, reiniciar, voltar ao início, fechar a aba ou usar o Voltar do navegador, nenhuma resposta antiga reaparece.
- [ ] **Sem dado pessoal:** nenhuma pergunta pede nome, CPF, telefone, e-mail ou endereço.

**Na API**

- [x] **Sem banco e sem arquivos:** o código do `triagem-api` não tem conexão com banco nem escrita em arquivo.
- [x] **Sem log das respostas:** nenhum `console.log` com o corpo da requisição; nos logs da Vercel (Runtime Logs) não aparece nenhuma resposta depois de um envio de teste.
- [x] **Sem cache:** a resposta de `/api/triagem` traz `Cache-Control: no-store`.
- [x] **CORS fechado:** em produção, `Access-Control-Allow-Origin` responde só o endereço do front.
- [x] **Avisos em toda resposta:** inclusive nos erros (400, 405, 413 e 415), com `modoTeste: true` e `avisos`.

**Execução de 09/12/2026 (API de produção, https://triagem-api.vercel.app):** os itens da API acima foram conferidos com respostas fictícias.

- Casos CT01 a CT18 enviados a `POST /api/triagem`, com o CT18 nas três variantes (falta de ar, suor frio e desmaio sem dor no peito): 20 de 20 com o nível esperado, `modoTeste: true` e os três avisos. CT13, CT14 e CT15 trouxeram os campos certos em `pendentes`, e o CT16 trouxe hipertensão e diabetes em `fatoresDeRisco`.
- Corpo com `nome` e `cpf` preenchidos com um texto marcador: o marcador não voltou na resposta.
- Erros 400, 405, 413 e 415: todos com `modoTeste: true` e o aviso de teste.
- Cabeçalhos: `Cache-Control: no-store` e `Access-Control-Allow-Origin: https://triagem-front-api.vercel.app`, mesmo com o pedido vindo de outra origem.
- Runtime Logs da Vercel (produção): só aparecem as linhas da própria plataforma ao iniciar a função. A busca pelo texto marcador não encontrou nada.

O item "Sem log das respostas" também tem teste automático: `test/privacidade.test.ts` do `triagem-api` confirma que nenhuma requisição, nem as com erro, chega ao console ou à rede.

## 3. Casos de teste do fluxo (front)

Executar no modo celular (320px) do navegador e num celular real.

| ID | Passos | Resultado esperado |
|---|---|---|
| CF01 | Abrir o endereço publicado | Capa com o aviso de versão de teste, o aviso de não diagnóstico e o 192; sem rolagem lateral |
| CF02 | Iniciar a triagem | Abre o perfil (idade e sexo) |
| CF03 | Continuar o perfil sem responder | Mensagens "Informe a sua idade para continuar." e "Responda esta pergunta para continuar."; foco vai para o primeiro erro |
| CF04 | Idade 17 | Tela de encerramento: a triagem é só para 18 anos ou mais; nenhum nível aparece |
| CF05 | Idade 18 e sexo escolhido | Abre sinais e sintomas |
| CF06 | Sintomas: continuar sem responder | Mensagem em cada pergunta sem resposta |
| CF07 | Dor no peito "Sim" | Aparecem as perguntas da dor: dor agora, tempo, intensidade, início repentino e irradiação |
| CF08 | Irradiação "Sim" | Aparece o local da irradiação, que é opcional |
| CF09 | Trocar dor no peito para "Não" | Perguntas da dor somem e as respostas delas são apagadas |
| CF10 | Revisão: escolher o cenário verde, amarelo e vermelho | Cada resultado ocupa a tela na cor do cenário, com orientação e os três avisos: não é diagnóstico, ligue 192 em urgência e a matriz não tem validação clínica |
| CF11 | No resultado, reiniciar | Volta ao perfil com todos os campos vazios |
| CF12 | No meio do fluxo, cancelar | Volta ao início com todas as respostas apagadas |
| CF13 | No meio do fluxo, usar o Voltar do navegador e depois o Avançar | Nenhuma resposta antiga reaparece |
| CF14 | Navegar só com teclado (Tab, Enter, Espaço) | Todos os controles alcançáveis, com contorno de foco visível |
| CF15 | Celular com "reduzir movimento" ligado | Animações da capa e do resultado não aparecem; o fluxo continua igual |

Fatores de risco (#9), a revisão definitiva (#10) e o modo teste (#11 e #13) ainda estão em desenvolvimento. Quando entrarem, acrescentar aqui:

| ID | Passos | Resultado esperado |
|---|---|---|
| CF16 | Fatores de risco sem responder | Mensagem em cada pergunta sem resposta |
| CF17 | Revisão: editar uma resposta | Volta à pergunta e a alteração aparece no resumo |
| CF18 | Modo teste local (`VITE_MODO_TESTE=true`): enviar para a API | Estado "Enviando..." e resultado com nível, orientação, critérios e todos os `avisos` |
| CF19 | Modo teste com a API desligada | Mensagem de erro direta, sem perder as respostas da tela |
| CF20 | Build com `VITE_MODO_TESTE=false` | Botão de envio à API não existe |
| CF21 | Link oficial (modo teste ligado): triagem até o envio | Nível da API com os três avisos e, em amarelo e vermelho, o botão do 192 |

## 4. Casos de teste da Matriz v1

Os casos estão definidos na spec do `triagem-api` (`specs/001-api-teste-matriz/spec.md`) e valem igual para o `triagem-motor`. Resumo:

| ID | Entrada | Esperado |
|---|---|---|
| CT01 | idade 17 | sem nível, `elegivel: false` |
| CT02 | idade 18, nenhum sintoma | verde |
| CT03 | dor atual + falta de ar | vermelho |
| CT04 | dor atual + suor frio | vermelho |
| CT05 | dor atual + desmaio "sim" | vermelho |
| CT06 | dor intensa, sem dor atual | vermelho |
| CT07 | dor há 15 min ou mais, sem dor atual | vermelho |
| CT08 | dor atual, leve, menos de 15 min, sem sinais associados | amarelo |
| CT09 | dor que já cessou, leve, menos de 15 min | amarelo |
| CT10 | só tontura | amarelo |
| CT11 | só palpitações | amarelo |
| CT12 | desmaio "não sei" | amarelo |
| CT13 | um campo obrigatório ausente ou inválido | amarelo, campo em `pendentes` |
| CT14 | dor no peito "sim" sem as perguntas complementares | amarelo, campos em `pendentes` |
| CT15 | vermelho com campo faltando | vermelho |
| CT16 | nenhum sintoma + hipertensão e diabetes "sim" | verde, com os dois em `fatoresDeRisco` |
| CT17 | todas as respostas "não sei" onde houver essa opção | amarelo |
| CT18 | desmaio, falta de ar ou suor frio "sim" sem dor no peito | amarelo |

Se um caso mudar, a mudança é feita na spec do `triagem-api` e copiada para cá e para o `triagem-motor` no mesmo dia.

## 5. Registro de execução

Anotar cada rodada de testes manuais. Celular: marca, modelo e navegador.

| Data | Quem testou | Tipo | Celular ou navegador | Casos | Resultado | Observações |
|---|---|---|---|---|---|---|
| | | | | | | |
