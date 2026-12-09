import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import type { Respostas } from '../tipos';
import { Sintomas } from './Sintomas';

const nada = () => {};
const tela = (respostas: Respostas) =>
  renderToStaticMarkup(<Sintomas respostas={respostas} responder={nada} aoVoltar={nada} aoContinuar={nada} aoCancelar={nada} />);

describe('Sinais e sintomas', () => {
  test('perguntas gerais com as opções da Fase 2 (seções 3.2 e 3.3)', () => {
    const h = tela({});
    for (const p of [
      'Você apresenta dor no peito?',
      'Você apresenta falta de ar?',
      'Você apresenta suor frio?',
      'Você apresenta tontura?',
      'Você apresenta palpitações?',
      'Você apresentou desmaio ou perda de consciência junto com os sintomas?',
    ])
      expect(h).toContain(p);
    expect(h.match(/type="radio"/g)).toHaveLength(5 * 2 + 3);
    expect(h).toContain('value="naosabe"');
  });
});
