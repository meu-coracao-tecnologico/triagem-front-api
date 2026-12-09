import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import App from './App';

test('começa na tela inicial com a faixa de teste', () => {
  const h = renderToStaticMarkup(<App />);
  expect(h).toContain('Versão de teste. Não use para diagnóstico.');
});
