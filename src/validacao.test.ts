import { describe, expect, test } from 'vitest';
import { errosPerfil, errosSintomas, menorDeIdade, mudancaDor, MSG } from './validacao';

describe('perfil', () => {
  test('idade e sexo são obrigatórios', () => {
    expect(errosPerfil({})).toEqual({ idade: MSG.idade, sexo: MSG.responda });
    expect(errosPerfil({ idade: 40 })).toEqual({ sexo: MSG.responda });
    expect(errosPerfil({ idade: 40, sexo: 'feminino' })).toEqual({});
  });

  test('17 encerra, 18 segue (regra 3.5.1)', () => {
    expect(menorDeIdade({ idade: 17 })).toBe(true);
    expect(menorDeIdade({ idade: 0 })).toBe(true);
    expect(menorDeIdade({ idade: 18 })).toBe(false);
    expect(menorDeIdade({})).toBe(false);
  });
});

describe('sinais e sintomas: perguntas gerais', () => {
  const todas = {
    dorNoPeito: 'nao',
    faltaDeAr: 'nao',
    suorFrio: 'nao',
    tontura: 'sim',
    palpitacoes: 'nao',
    desmaio: 'naosabe',
  } as const;

  test('as seis perguntas são obrigatórias', () => {
    expect(Object.keys(errosSintomas({}))).toEqual([
      'dorNoPeito',
      'faltaDeAr',
      'suorFrio',
      'tontura',
      'palpitacoes',
      'desmaio',
    ]);
    expect(errosSintomas(todas)).toEqual({});
  });

  test('"Não sei" conta como resposta no desmaio', () => {
    expect(errosSintomas({ ...todas, desmaio: 'naosabe' })).toEqual({});
  });
});

describe('sinais e sintomas: perguntas sobre a dor', () => {
  const gerais = {
    faltaDeAr: 'nao',
    suorFrio: 'nao',
    tontura: 'nao',
    palpitacoes: 'nao',
    desmaio: 'nao',
  } as const;
  const dor = {
    dorAtual: 'sim',
    tempoDor: 'menos15',
    intensidade: 'leve',
    inicioRepentino: 'naosabe',
    irradiacao: 'nao',
  } as const;

  test('com dor no peito, as cinco perguntas da dor são obrigatórias; o local não', () => {
    expect(Object.keys(errosSintomas({ ...gerais, dorNoPeito: 'sim' }))).toEqual([
      'dorAtual',
      'tempoDor',
      'intensidade',
      'inicioRepentino',
      'irradiacao',
    ]);
    expect(errosSintomas({ ...gerais, dorNoPeito: 'sim', ...dor })).toEqual({});
    expect(errosSintomas({ ...gerais, dorNoPeito: 'sim', ...dor, irradiacao: 'sim' })).toEqual({});
  });

  test('sem dor no peito, não pede nada da dor', () => {
    expect(errosSintomas({ ...gerais, dorNoPeito: 'nao' })).toEqual({});
  });

  test('mudar dor no peito para Não apaga as respostas da dor', () => {
    expect(mudancaDor('dorNoPeito', 'nao')).toEqual({
      dorNoPeito: 'nao',
      dorAtual: undefined,
      tempoDor: undefined,
      intensidade: undefined,
      inicioRepentino: undefined,
      irradiacao: undefined,
      localIrradiacao: undefined,
    });
    expect(mudancaDor('dorNoPeito', 'sim')).toEqual({ dorNoPeito: 'sim' });
  });

  test('irradiação Não apaga o local', () => {
    expect(mudancaDor('irradiacao', 'nao')).toEqual({
      irradiacao: 'nao',
      localIrradiacao: undefined,
    });
    expect(mudancaDor('irradiacao', 'sim')).toEqual({ irradiacao: 'sim' });
  });
});
