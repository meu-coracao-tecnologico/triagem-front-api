# Limitações e riscos

Registro do escopo clínico, dos testes e dos riscos de uso do *Meu Coração é Tecnológico*. Vale para as duas versões: a original, só no navegador (`triagem-front-` e `triagem-motor`), e a com back-end (`triagem-front-api` e `triagem-api`).

## 1. A matriz não tem validação clínica

- A Matriz de Decisão v1 é uma **proposta acadêmica**. A equipe de Enfermagem deixou o projeto e toda aprovação clínica foi retirada (escopo v3.0, 09/12/2026).
- Ela não emite diagnóstico e não deve ser usada com pessoas reais. Classifica apenas respostas fictícias, nos testes da equipe.
- Desde 11/12/2026 (PM-03), o link oficial **mostra o nível calculado** pela Matriz v1, em modo teste. O resultado vem sempre com o aviso de ambiente de teste, o de não diagnóstico, o de matriz sem validação e o 192. Os cenários manuais continuam na revisão.
- As regras vêm do documento da Fase 2 (v2.0), que é a fonte de verdade. Nenhuma regra clínica foi criada ou ajustada pela equipe de desenvolvimento; os pontos ambíguos foram lidos ao pé da letra e estão na seção 2.

## 2. Limitações conhecidas da Matriz v1

Como o motor aplica os pontos do documento da Fase 2 (issue #2 do `triagem-motor`):

| Ponto do documento da Fase 2 | Como o motor aplica |
|---|---|
| "dor intensa no peito" | Vermelho, com ou sem dor atual |
| "dor persistente por 15 minutos ou mais" | Vermelho, com ou sem dor atual |
| Falta de ar, suor frio ou desmaio | Vermelho só junto com dor no peito atual |
| Desmaio, falta de ar ou suor frio sem dor no peito | Amarelo: a linha Verde exige ausência dos demais sintomas (decisão da equipe, 09/12/2026) |
| Início repentino e irradiação | Coletados; a tabela não os usa para definir o nível |
| "Combinação de sinais importantes" | Sem definição no documento; não aplicada |
| "Não sei" em desmaio | Amarelo (regra: desconhecido não é ausência) |
| Hipertensão e diabetes | Registradas como fator de risco; não mudam o nível sozinhas |
| Resposta faltando | Nunca verde (regra 6) |

As duas primeiras linhas não aparecem na seção 3.6 do documento da Fase 2: são a leitura literal da linha vermelha da tabela 3.4.

**Outras limitações**

- Só adultos: menores de 18 anos têm a triagem encerrada, sem nível.
- A triagem não mede sinais vitais (pressão, frequência cardíaca, saturação) e depende do que a pessoa relata.
- Sem histórico: nada é guardado, então não há como comparar duas triagens da mesma pessoa.
- O sexo tem três opções (Masculino, Feminino e Prefiro não dizer), decididas pela equipe em 09/12/2026. O sexo não muda o nível.
- A versão com back-end precisa de internet para o modo teste. A versão original funciona sem rede depois de carregada.

## 3. Resumo dos testes

Situação em 09/12/2026. Os critérios de cada tipo estão no [plano de testes](plano-de-testes.md).

| Tipo | Onde | Resultado |
|---|---|---|
| Matriz v1, casos CT01 a CT18 | `triagem-motor` (`node --test`) | 26 de 26 testes passam |
| Matriz v1 e API | `triagem-api` (Vitest) | 53 de 53 testes passam, incluindo os códigos de erro (400, 405, 413 e 415), CORS, os avisos em toda resposta e a ausência de log |
| Telas, validação, limpeza das respostas e privacidade do código | `triagem-front-api` (Vitest) | 47 de 47 testes passam |
| Publicação | https://meu-coracao-tecnologico.vercel.app | Modo teste ligado (11/12/2026): triagem completa chega ao nível da API com os avisos; sem cookie, sem storage e sem chamar outro endereço além da `triagem-api` |
| Celulares reais (pelo menos 3 modelos) | Issue #17 | Pendente |
| Usabilidade com participantes | Issue #18 | Pendente |
| Checklist LGPD completo | Plano de testes, seção 2 | Pendente de execução no endereço publicado |

Atualizar esta tabela depois dos testes em celulares e de usabilidade (14 e 15/12).

## 4. Riscos de uso e como foram tratados

| Risco | Como foi tratado | Responsável |
|---|---|---|
| Participante tomar o resultado como diagnóstico | Aviso fixo em todas as telas e em toda resposta da API; cenários escolhidos manualmente; Matriz v1 restrita a testes da equipe | Pedro |
| Pessoa com sinais de urgência esperar o fim da triagem | Aviso "Em urgência, não espere: ligue 192" desde a capa e em todo resultado | Pedro |
| Back-end guardar respostas por engano (logs, cache ou banco) | API sem banco, sem log do conteúdo das requisições e com `Cache-Control: no-store`. O teste `test/privacidade.test.ts` do `triagem-api` confirma que nenhuma requisição, nem as com erro, chega ao console ou à rede | Pedro |
| Resposta antiga aparecer para a próxima pessoa no mesmo celular | Respostas apagadas ao cancelar, reiniciar, voltar ao início, sair da página e usar o Voltar do navegador, com teste automático | Pedro |
| Coleta de dado pessoal | Nenhuma pergunta pede nome, CPF ou contato; nada vai para a URL, cookies ou storage, com teste automático no código | Pedro |
| Falta de validação clínica | Matriz v1 tratada como proposta acadêmica, usada só em testes e sempre com aviso de não diagnóstico | Vitória e Bruna |
| Participante tomar o nível automático como diagnóstico | Faixa "Versão de teste" em todas as telas, rótulo "Modo teste da equipe" no resultado e os três avisos da API; `VITE_MODO_TESTE=false` desliga o envio | Pedro |
| Back-end não aceito ou atrasado | Versão original, só no navegador, mantida como plano B | Thalison e Bianca |
| Semana de provas N2 paralisar o projeto | Versão congelada em 04/12; na N2, apenas correções críticas e o back-end de testes | Thalison e Bianca |

Os riscos de participante, back-end, validação clínica e N2 vêm da seção 6 do escopo. Os de urgência, resposta antiga, dado pessoal, modo teste e plano B foram levantados durante o desenvolvimento; os responsáveis deles são uma sugestão para o Gerente de Projeto confirmar.
