import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Encerrado } from './Encerrado';

test('explica o limite de idade, não mostra nível e oferece voltar ao início', () => {
  const h = renderToStaticMarkup(<Encerrado aoVoltarAoInicio={() => {}} />);
  expect(h).toContain('Triagem encerrada');
  expect(h).toContain('18 anos ou mais');
  expect(h).toContain('as respostas foram apagadas');
  expect(h).toContain('192');
  expect(h).toContain('Voltar ao início');
  expect(h).not.toMatch(/verde|amarelo|vermelho/i);
});
