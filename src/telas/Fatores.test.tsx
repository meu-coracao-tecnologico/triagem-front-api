import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { errosFatores, MSG } from '../validacao';
import { Fatores } from './Fatores';

const nada = () => {};
test('fatores exigem as duas respostas, sem tratar Não sei como ausência', () => {
  expect(errosFatores({})).toEqual({ hipertensao: MSG.responda, diabetes: MSG.responda });
  expect(errosFatores({ hipertensao: 'sim' })).toEqual({ diabetes: MSG.responda });
  expect(errosFatores({ diabetes: 'nao' })).toEqual({ hipertensao: MSG.responda });
  for (const hipertensao of ['sim', 'nao', 'naosabe'] as const) {
    for (const diabetes of ['sim', 'nao', 'naosabe'] as const)
      expect(errosFatores({ hipertensao, diabetes })).toEqual({});
  }
});
test('dois grupos de radios com Sim, Não e Não sei preservam os valores', () => {
  const h = renderToStaticMarkup(
    <Fatores
      respostas={{ hipertensao: 'naosabe', diabetes: 'sim' }}
      responder={nada}
      aoVoltar={nada}
      aoContinuar={nada}
      aoCancelar={nada}
    />,
  );
  expect(h).toContain('Fatores de risco');
  expect(h).toContain('Hipertensão');
  expect(h).toContain('Diabetes');
  expect(h.match(/type="radio"/g)).toHaveLength(6);
  expect(h.match(/value="naosabe"/g)).toHaveLength(2);
  expect(h.match(/checked=""/g)).toHaveLength(2);
  expect(h).toContain('Cancelar e apagar as respostas');
  expect(h).not.toContain('Responda esta pergunta para continuar.');
});
