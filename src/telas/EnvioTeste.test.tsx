import type { ButtonHTMLAttributes } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, expect, test, vi } from 'vitest';
import { enviarTriagem, MENSAGEM_SEM_CONEXAO, type RetornoTriagem } from '../api';
import type { Respostas, ResultadoTriagem } from '../tipos';
import { EnvioTeste } from './EnvioTeste';

const controle = vi.hoisted(() => ({
  modo: false,
  clicar: undefined as (() => Promise<void>) | undefined,
  atualizacoes: [] as unknown[],
  desmontar: [] as (() => void)[],
}));
vi.mock('../config', () => ({
  get MODO_TESTE() {
    return controle.modo;
  },
}));
vi.mock('../api', async (original) => ({
  ...(await original<typeof import('../api')>()),
  enviarTriagem: vi.fn(),
}));
vi.mock('react', async (original) => {
  const react = await original<typeof import('react')>();
  return {
    ...react,
    useState<T>(inicial?: T | (() => T)) {
      const [estado, atualizar] = react.useState(inicial);
      return [
        estado,
        (valor: Parameters<typeof atualizar>[0]) => {
          controle.atualizacoes.push(valor);
          atualizar(valor);
        },
      ];
    },
    useEffect(efeito: () => void | (() => void)) {
      const limpar = efeito();
      if (limpar) controle.desmontar.push(limpar);
    },
  };
});
vi.mock('../componentes/Botao', async (original) => {
  const { Botao } = await original<typeof import('../componentes/Botao')>();
  return {
    Botao(props: ButtonHTMLAttributes<HTMLButtonElement>) {
      controle.clicar = props.onClick as (() => Promise<void>) | undefined;
      return <Botao {...props} />;
    },
  };
});

const resultado: ResultadoTriagem = {
  modoTeste: true,
  elegivel: true,
  nivel: 'verde',
  criterios: [],
  fatoresDeRisco: [],
  pendentes: [],
  orientacao: 'Orientação fictícia',
  matrizVersao: 'v1',
  matrizValidada: false,
  avisos: ['Aviso fictício'],
};
beforeEach(() => {
  controle.modo = true;
  controle.clicar = undefined;
  controle.atualizacoes = [];
  controle.desmontar = [];
  vi.mocked(enviarTriagem).mockReset();
});

test('não existe envio fora do modo teste', () => {
  controle.modo = false;
  expect(renderToStaticMarkup(<EnvioTeste respostas={{}} aoResultado={vi.fn()} />)).toBe('');
  expect(enviarTriagem).not.toHaveBeenCalled();
});

test('mostra o botão e a instrução de usar apenas respostas fictícias', () => {
  const h = renderToStaticMarkup(<EnvioTeste respostas={{}} aoResultado={vi.fn()} />);
  expect(h).toContain('Enviar para a API (teste da equipe)');
  expect(h).toContain('Use apenas respostas fictícias');
});

test('um envio por vez, com estado de espera e encaminhamento do resultado', async () => {
  let resolver!: (retorno: RetornoTriagem) => void;
  vi.mocked(enviarTriagem).mockReturnValue(
    new Promise((r) => {
      resolver = r;
    }),
  );
  const respostas: Respostas = Object.freeze({ idade: 40, hipertensao: 'naosabe' });
  const aoResultado = vi.fn();
  renderToStaticMarkup(<EnvioTeste respostas={respostas} aoResultado={aoResultado} />);
  const pendente = controle.clicar!();
  await controle.clicar!();
  expect(enviarTriagem).toHaveBeenCalledExactlyOnceWith(respostas);
  expect(controle.atualizacoes).toContain(true);
  resolver({ ok: true, resultado });
  await pendente;
  expect(controle.atualizacoes).toContain(false);
  expect(aoResultado).toHaveBeenCalledExactlyOnceWith(resultado);
  expect(respostas).toEqual({ idade: 40, hipertensao: 'naosabe' });
});

test('falha de conexão mostra a mensagem e preserva as respostas para tentar de novo', async () => {
  vi.mocked(enviarTriagem).mockResolvedValue({ ok: false, mensagem: MENSAGEM_SEM_CONEXAO });
  const respostas: Respostas = Object.freeze({ idade: 40, diabetes: 'sim' });
  const aoResultado = vi.fn();
  renderToStaticMarkup(<EnvioTeste respostas={respostas} aoResultado={aoResultado} />);
  await controle.clicar!();
  expect(controle.atualizacoes).toContain(MENSAGEM_SEM_CONEXAO);
  expect(aoResultado).not.toHaveBeenCalled();
  expect(respostas).toEqual({ idade: 40, diabetes: 'sim' });
  await controle.clicar!();
  expect(enviarTriagem).toHaveBeenCalledTimes(2);
});

test('resposta atrasada é ignorada depois de cancelar ou sair da revisão', async () => {
  let resolver!: (retorno: RetornoTriagem) => void;
  vi.mocked(enviarTriagem).mockReturnValue(
    new Promise((r) => {
      resolver = r;
    }),
  );
  const aoResultado = vi.fn();
  renderToStaticMarkup(<EnvioTeste respostas={{}} aoResultado={aoResultado} />);
  const pendente = controle.clicar!();
  for (const limpar of controle.desmontar) limpar();
  resolver({ ok: true, resultado });
  await pendente;
  expect(aoResultado).not.toHaveBeenCalled();
});
