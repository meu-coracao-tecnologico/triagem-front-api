import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import type { ResultadoTriagem } from '../tipos';
import { ResultadoTeste } from './ResultadoTeste';

const nada = () => {};
const base: ResultadoTriagem = {
  modoTeste: true,
  elegivel: true,
  nivel: 'verde',
  criterios: ['Critério fictício A', 'Critério fictício B'],
  fatoresDeRisco: [],
  pendentes: [],
  orientacao: 'ORIENTACAO_EXCLUSIVA_DA_API',
  matrizVersao: 'v1',
  matrizValidada: false,
  avisos: [
    'AVISO_1: não é diagnóstico.',
    'AVISO_2: 192 (SAMU).',
    'AVISO_3: matriz sem validação.',
    'AVISO_4_ADICIONAL',
  ],
};
const tela = (resultado: ResultadoTriagem) =>
  renderToStaticMarkup(
    <ResultadoTeste resultado={resultado} aoEncerrar={nada} aoNovaTriagem={nada} />,
  );

describe('Resultado do modo teste', () => {
  test.each(['verde', 'amarelo', 'vermelho'] as const)(
    '%s: nível e orientação são os da API, com todos os avisos antes da orientação',
    (nivel) => {
      const h = tela({ ...base, nivel });
      expect(h).toContain(`resultado-${nivel}`);
      expect(h).toContain(`Modo teste da equipe · ${nivel}`);
      expect(h).toContain(base.orientacao);
      for (const aviso of base.avisos) {
        expect(h).toContain(aviso);
        expect(h.indexOf(aviso)).toBeLessThan(h.indexOf(base.orientacao!));
      }
      expect(h).toContain('Por que este nível');
      for (const criterio of base.criterios) expect(h).toContain(criterio);
      expect(h).toContain('Iniciar nova triagem');
      expect(h).not.toContain('Cenário demonstrativo');
      expect(h).not.toContain('Preparando o cenário');
    },
  );

  test('não elegível encerra sem nível, mesmo se um nível estiver preenchido', () => {
    const h = tela({ ...base, elegivel: false, nivel: 'vermelho', orientacao: null });
    expect(h).toContain('Triagem encerrada');
    expect(h).toContain('18 anos ou mais');
    expect(h).toContain('Iniciar nova triagem');
    for (const aviso of base.avisos) expect(h).toContain(aviso);
    expect(h).not.toContain('resultado-vermelho');
    expect(h).not.toContain('Atendimento imediato');
    expect(h).not.toContain('Por que este nível');
  });

  test('nível nulo tem apresentação neutra e nunca assume verde', () => {
    const h = tela({ ...base, nivel: null, orientacao: null, criterios: [], pendentes: ['idade'] });
    expect(h).toContain('Resultado indeterminado');
    expect(h).not.toMatch(/resultado-(verde|amarelo|vermelho)/);
    for (const aviso of base.avisos) expect(h).toContain(aviso);
    expect(h).toContain('Respostas pendentes');
    expect(h).toContain('idade');
  });

  test('aviso repetido não é descartado, e textos recebidos são escapados', () => {
    const h = tela({
      ...base,
      avisos: ['AVISO_REPETIDO', 'AVISO_REPETIDO', '<script>fictício</script>'],
    });
    expect(h.match(/AVISO_REPETIDO/g)).toHaveLength(2);
    expect(h).toContain('&lt;script&gt;fictício&lt;/script&gt;');
    expect(h).not.toContain('<script>fictício</script>');
  });
});
