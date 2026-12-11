import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import type { Respostas } from '../tipos';
import { Revisao } from './Revisao';

const nada = () => {};
const tela = (respostas: Respostas) =>
  renderToStaticMarkup(
    <Revisao
      respostas={respostas}
      aoEditar={nada}
      aoVoltar={nada}
      aoCancelar={nada}
      aoCenario={nada}
      aoResultado={nada}
    />,
  );

describe('Revisão demonstrativa', () => {
  test('três blocos com respostas legíveis e um botão Editar por bloco', () => {
    const h = tela({
      idade: 40,
      sexo: 'prefiro-nao-dizer',
      dorNoPeito: 'nao',
      hipertensao: 'naosabe',
      diabetes: 'sim',
    });
    for (const texto of [
      'Perfil',
      'Sinais e sintomas',
      'Fatores de risco',
      '40',
      'Prefiro não dizer',
      'Não sei',
      'Sim',
    ])
      expect(h).toContain(texto);
    expect(h.match(/aria-label="Editar /g)).toHaveLength(3);
    expect(h).toContain('Editar perfil');
    expect(h).toContain('Editar sinais e sintomas');
    expect(h).toContain('Editar fatores de risco');
  });

  test('perguntas condicionais não expõem valores antigos quando não há dor ou irradiação', () => {
    const h = tela({
      dorNoPeito: 'nao',
      tempoDor: '15oumais',
      irradiacao: 'sim',
      localIrradiacao: 'LOCAL_ANTIGO',
    });
    expect(h).not.toContain('Há quanto tempo a dor começou?');
    expect(h).not.toContain('LOCAL_ANTIGO');
    const comDor = tela({
      dorNoPeito: 'sim',
      tempoDor: '15oumais',
      intensidade: 'moderada',
      irradiacao: 'nao',
      localIrradiacao: 'LOCAL_ANTIGO',
    });
    expect(comDor).toContain('15 minutos ou mais');
    expect(comDor).toContain('Moderada');
    expect(comDor).not.toContain('LOCAL_ANTIGO');
  });

  test('local opcional com irradiação é mostrado como texto, escapado pelo React', () => {
    const h = tela({ dorNoPeito: 'sim', irradiacao: 'sim', localIrradiacao: '<b>fictício</b>' });
    expect(h).toContain('&lt;b&gt;fictício&lt;/b&gt;');
    expect(h).not.toContain('<b>fictício</b>');
  });

  test('cenários são manuais, com os três nomes e cores, e exigem escolha antes de ver', () => {
    const h = tela({});
    expect(h).toContain(
      'Escolha manual para a demonstração. Não é uma classificação das suas respostas.',
    );
    for (const texto of [
      'Orientação preventiva',
      'Avaliação não emergencial',
      'Atendimento imediato',
      'VERDE',
      'AMARELO',
      'VERMELHO',
    ])
      expect(h).toContain(texto);
    expect(h.match(/aria-pressed="false"/g)).toHaveLength(3);
    expect(h).toMatch(/disabled=""[^>]*>Ver cenário/);
    expect(h).toContain('Cancelar e apagar as respostas');
    expect(h).not.toContain('Enviar para a API');
  });
});
