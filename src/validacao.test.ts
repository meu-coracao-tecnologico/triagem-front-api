import { describe, expect, test } from 'vitest';
import { errosPerfil, errosSintomas, menorDeIdade, MSG } from './validacao';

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
  const todas = { dorNoPeito: 'nao', faltaDeAr: 'nao', suorFrio: 'nao', tontura: 'sim', palpitacoes: 'nao', desmaio: 'naosabe' } as const;

  test('as seis perguntas são obrigatórias', () => {
    expect(Object.keys(errosSintomas({}))).toEqual(['dorNoPeito', 'faltaDeAr', 'suorFrio', 'tontura', 'palpitacoes', 'desmaio']);
    expect(errosSintomas(todas)).toEqual({});
  });

  test('"Não sei" conta como resposta no desmaio', () => {
    expect(errosSintomas({ ...todas, desmaio: 'naosabe' })).toEqual({});
  });
});
