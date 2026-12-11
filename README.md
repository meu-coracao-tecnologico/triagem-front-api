# triagem-front-api

Front da versão **com back-end** do projeto *Meu Coração é Tecnológico* (FAMETRO, Unidade Cachoeirinha), em **React + TypeScript** (Vite), publicado na **Vercel**.

No link oficial, https://meu-coracao-tecnologico.vercel.app, o modo teste está ligado: o app envia as respostas à API (`triagem-api`) e mostra o nível devolvido, sempre com os avisos de teste, de não diagnóstico e do 192. Os cenários demonstrativos escolhidos manualmente continuam na revisão.

> **Somente para teste. Não use para diagnóstico.**
> A Matriz de Decisão v1 não tem validação de profissional de saúde (a Enfermagem não participa mais do projeto). Esta versão serve só para a equipe validar o fluxo e as regras. Todas as telas mostram a faixa "Versão de teste. Não use para diagnóstico.", e a tela de resultado mostra todos os textos de `avisos` que a API devolve.

| Versão | Repositórios |
|---|---|
| Só navegador (plano B) | `triagem-motor`, `triagem-front-` |
| Com back-end (teste) | `triagem-api`, `triagem-front-api` |

## Como rodar

Requer Node.js 20 ou mais recente.

```bash
npm install
cp .env.example .env.local   # ajuste se precisar
npm run dev                  # http://localhost:5173
npm test                     # testes (Vitest)
npm run lint                 # verificação de código (oxlint)
npm run format               # formata com Prettier
npm run build                # checa os tipos e gera dist/
```

Para usar o modo teste localmente, rode também a API (`npm run dev` no `triagem-api`, porta 3000) e coloque `VITE_MODO_TESTE=true` no `.env.local`.

| Variável | Padrão | Para quê |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3000` | Endereço da `triagem-api` |
| `VITE_MODO_TESTE` | `false` | `true` liga o envio para a API (só testes da equipe) |

## Estrutura

```
src/main.tsx      entrada do React
src/App.tsx       telas do fluxo (em construção, ver issues)
src/config.ts     API_URL e MODO_TESTE
src/tipos.ts      tipos do contrato com a API (cópia do triagem-api)
src/api.ts        enviarTriagem(): chama POST /api/triagem e trata erros
src/index.css     tokens de cor, fonte e espaçamento
```

## Privacidade (LGPD)

- Respostas só no estado do React. Nunca em `localStorage`, `sessionStorage`, cookies ou na URL.
- Nenhuma requisição além da `triagem-api`, e só com `MODO_TESTE` ligado.
- Fim da triagem, cancelar ou iniciar outra apagam tudo.

## Regras visuais

- Sem sombras: hierarquia só por contraste de fundo e bordas sólidas de 1px
- Sem gradientes, glassmorphism ou backdrop-blur; cantos com raio de no máximo 4px
- Sem emojis em títulos, rótulos e botões; sem ícones em círculos coloridos; sem ilustrações decorativas
- Texto alinhado à esquerda; nada centralizado com mais de 2 linhas
- Espaçamentos múltiplos de 8px (8, 16, 24, 48, 96)
- Um único ponto focal por tela; o secundário perde contraste, não ganha tamanho
- Fonte monoespaçada para números, idades, datas e etapas
- Cor de destaque em no máximo 10% da tela; verde, amarelo e vermelho só nas telas de resultado
- Hover seco (120ms ease-out) por inversão de cor ou cor de borda; sem scale
- Focus visível: outline de 2px na cor de destaque, com offset de 2px
- Mensagens de erro e de estado vazio em linguagem direta

## Deploy na Vercel

1. Na Vercel, **Add New → Project** e importe `meu-coracao-tecnologico/triagem-front-api`. O preset **Vite** é detectado sozinho.
2. Em **Environment Variables**, defina `VITE_API_URL` com o endereço da API publicada e `VITE_MODO_TESTE` (`true` no link oficial desde 11/12/2026).
3. No projeto da API, coloque o endereço deste front em `CORS_ORIGEM`.

Publicado em https://meu-coracao-tecnologico.vercel.app (link oficial) e https://triagem-front-api.vercel.app (mesmo deploy), com `VITE_API_URL=https://triagem-api.vercel.app` e `VITE_MODO_TESTE=true` em Production e Preview desde 11/12/2026. A API aceita os dois endereços em `CORS_ORIGEM`. Conferido em 11/12/2026 no link oficial: triagem completa chega ao nível da API com todos os avisos. A página não grava cookie nem storage e só chama a `triagem-api`.

Push na `main` publica a produção; as outras branches geram um preview. Mudou variável, refaça o deploy (o Vite embute o valor no build).

**Previews:** a API de produção só aceita os endereços de produção do front em `CORS_ORIGEM`, então o envio falha num preview. Para testar uma branch com a API, rode localmente (veja Como rodar).

## Como contribuir

1. Pegue uma issue e se atribua.
2. Crie uma branch `issue-NUMERO` a partir da `main`.
3. Abra um pull request com `Closes #NUMERO` na descrição. O GitHub Actions roda lint, testes e build.

## Design

- [Guia de design e branding](docs/guia-de-design.md): essência, cores, tipografia, logo, layout, componentes e motion.
- `src/index.css`: tokens em variáveis CSS e estilos de base; `src/tokens.ts` é o espelho em TypeScript.
- `src/assets/fontes/`: Big Shoulders Display, Instrument Serif e Atkinson Hyperlegible Next e Mono (licença OFL), servidas pelo próprio site.
- `public/`: logo, favicon e ícone de app. `src/assets/texturas/`: texturas da capa.
