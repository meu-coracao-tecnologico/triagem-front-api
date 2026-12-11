import { describe, expect, test, vi } from 'vitest';
import { enviarTriagem, MENSAGEM_SEM_CONEXAO } from './api';

const resultado = {
  modoTeste: true,
  elegivel: true,
  nivel: 'verde',
  criterios: [],
  fatoresDeRisco: [],
  pendentes: [],
  orientacao: 'x',
  matrizVersao: 'v1',
  matrizValidada: false,
  avisos: ['a', 'b', 'c'],
};

const respostaJson = (status: number, corpo: unknown) =>
  new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json' } });

describe('enviarTriagem', () => {
  test('envia só os campos da matriz para /api/triagem', async () => {
    const fetchFn = vi.fn(async () => respostaJson(200, resultado));
    await enviarTriagem(
      { idade: 40, dorNoPeito: 'nao', nome: 'Fulano' } as never,
      fetchFn as typeof fetch,
    );
    const [url, opcoes] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('http://localhost:3000/api/triagem');
    expect(JSON.parse(opcoes.body as string)).toEqual({ idade: 40, dorNoPeito: 'nao' });
  });

  test('devolve o resultado quando a API responde 200', async () => {
    const r = await enviarTriagem({}, (async () => respostaJson(200, resultado)) as typeof fetch);
    expect(r).toEqual({ ok: true, resultado });
  });

  test('devolve a mensagem de erro da API', async () => {
    const r = await enviarTriagem({}, (async () =>
      respostaJson(400, { erro: 'O corpo não é um JSON válido.' })) as typeof fetch);
    expect(r).toEqual({ ok: false, mensagem: 'O corpo não é um JSON válido.' });
  });

  test('sem conexão: mensagem direta', async () => {
    const r = await enviarTriagem({}, (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch);
    expect(r).toEqual({ ok: false, mensagem: MENSAGEM_SEM_CONEXAO });
  });
});
