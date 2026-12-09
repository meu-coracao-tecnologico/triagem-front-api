import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Perfil } from './Perfil';

const nada = () => {};

test('sexo: Homem, Mulher e Prefiro não informar, nessa ordem', () => {
  const h = renderToStaticMarkup(<Perfil respostas={{}} responder={nada} aoVoltar={nada} aoContinuar={nada} aoCancelar={nada} />);
  const ordem = ['Homem', 'Mulher', 'Prefiro não informar'].map((r) => h.indexOf(`>${r}<`));
  expect(ordem.every((i) => i > 0)).toBe(true);
  expect(ordem).toEqual([...ordem].sort((a, b) => a - b));
  expect(h).not.toMatch(/Feminino|Masculino/);
});
