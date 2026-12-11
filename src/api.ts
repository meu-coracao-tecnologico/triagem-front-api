import { API_URL } from './config';
import { CAMPOS, type ErroApi, type Respostas, type ResultadoTriagem } from './tipos';

export type RetornoTriagem =
  { ok: true; resultado: ResultadoTriagem } | { ok: false; mensagem: string };

export const MENSAGEM_SEM_CONEXAO =
  'Não foi possível falar com o servidor de teste. Tente de novo.';

/**
 * Envia as respostas para a triagem-api (modo teste) e devolve o resultado.
 * Nunca lança erro: falhas voltam como { ok: false, mensagem } para a tela mostrar.
 * Só os campos da matriz são enviados. Nada é guardado no navegador.
 */
export async function enviarTriagem(
  respostas: Respostas,
  fetchFn: typeof fetch = fetch,
): Promise<RetornoTriagem> {
  const corpo: Respostas = {};
  for (const campo of CAMPOS) {
    if (respostas[campo] !== undefined)
      (corpo as Record<string, unknown>)[campo] = respostas[campo];
  }

  let resposta: Response;
  try {
    resposta = await fetchFn(`${API_URL}/api/triagem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
      cache: 'no-store',
    });
  } catch {
    return { ok: false, mensagem: MENSAGEM_SEM_CONEXAO };
  }

  let dados: unknown;
  try {
    dados = await resposta.json();
  } catch {
    return { ok: false, mensagem: MENSAGEM_SEM_CONEXAO };
  }

  if (!resposta.ok) {
    const erro = (dados as Partial<ErroApi>)?.erro;
    return { ok: false, mensagem: typeof erro === 'string' ? erro : MENSAGEM_SEM_CONEXAO };
  }
  return { ok: true, resultado: dados as ResultadoTriagem };
}
