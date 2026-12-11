import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Perfil } from './Perfil';

const nada = () => {};

test('sexo: Masculino, Feminino e Prefiro não dizer, nessa ordem', () => {
  const h = renderToStaticMarkup(
    <Perfil respostas={{}} responder={nada} aoVoltar={nada} aoContinuar={nada} aoCancelar={nada} />,
  );
  const ordem = ['Masculino', 'Feminino', 'Prefiro não dizer'].map((r) => h.indexOf(`>${r}<`));
  expect(ordem.every((i) => i > 0)).toBe(true);
  expect(ordem).toEqual([...ordem].sort((a, b) => a - b));
  expect(h).not.toMatch(/Homem|Mulher|Prefiro não informar/);
});
