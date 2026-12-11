import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import type { Respostas } from '../tipos';
import { Sintomas } from './Sintomas';

const nada = () => {};
const tela = (respostas: Respostas) =>
  renderToStaticMarkup(
    <Sintomas
      respostas={respostas}
      responder={nada}
      aoVoltar={nada}
      aoContinuar={nada}
      aoCancelar={nada}
    />,
  );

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

  test('as perguntas da dor só aparecem com dor no peito; o local, só com irradiação', () => {
    const perguntasDor = [
      'A dor no peito está acontecendo neste momento?',
      'Há quanto tempo a dor começou?',
      'Como você classificaria a intensidade da dor?',
      'A dor começou de forma repentina?',
      'A dor se espalha para outra região?',
    ];
    const sem = tela({ dorNoPeito: 'nao' });
    for (const p of perguntasDor) expect(sem).not.toContain(p);
    const com = tela({ dorNoPeito: 'sim' });
    for (const p of perguntasDor) expect(com).toContain(p);
    expect(com).toContain('Menos de 15 minutos');
    expect(com).toContain('15 minutos ou mais');
    expect(com).toContain('Moderada');
    expect(com).not.toContain('Para onde a dor se espalha?');
    expect(tela({ dorNoPeito: 'sim', irradiacao: 'sim' })).toContain('Para onde a dor se espalha?');
  });
});
