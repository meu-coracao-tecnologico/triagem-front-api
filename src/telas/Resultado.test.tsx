import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import type { Cenario } from '../tokens';
import { Resultado } from './Resultado';

const nada = () => {};
const tela = (cenario: Cenario) =>
  renderToStaticMarkup(<Resultado cenario={cenario} aoEncerrar={nada} aoNovaTriagem={nada} />)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
const html = (cenario: Cenario) =>
  renderToStaticMarkup(<Resultado cenario={cenario} aoEncerrar={nada} aoNovaTriagem={nada} />);

describe('Resultado dos cenários demonstrativos', () => {
  test('verde: orientação preventiva da tabela 3.4', () => {
    const t = tela('verde');
    expect(t).toContain('Cenário demonstrativo · Verde');
    expect(t).toContain('Orientação preventiva');
    expect(t).toContain('acompanhamento periódico');
    expect(t).toContain('não significa ausência de doença');
  });

  test('amarelo: avaliação profissional, sem adiar se piorar', () => {
    const t = tela('amarelo');
    expect(t).toContain('Avaliação não emergencial');
    expect(t).toContain('avaliação de um profissional de saúde');
    expect(t).toContain('sem adiar o atendimento se os sintomas piorarem');
  });

  test('vermelho: emergência e ligar 192 como único botão cheio', () => {
    const t = tela('vermelho');
    expect(t).toContain('Atendimento imediato');
    expect(t).toContain('atendimento de emergência imediatamente');
    const h = html('vermelho');
    expect(h).toMatch(/<a class="ligar ligar-cheio" href="tel:192">/);
    expect(h).not.toContain('botao-escuro');
    expect(h).not.toContain('botao-principal');
  });

  test.each(['verde', 'amarelo', 'vermelho'] as const)('%s: avisos e nova triagem', (c) => {
    const t = tela(c);
    expect(t).toContain('Este sistema não emite diagnóstico e não substitui a avaliação médica.');
    expect(t).toContain('ligue 192 (SAMU)');
    expect(t).toContain('escolhido manualmente');
    expect(t).toContain('não é uma classificação das suas respostas');
    expect(t).toContain('não tem validação de profissional de saúde');
    expect(t).toContain('Suas respostas já foram apagadas.');
    expect(t).toContain('Iniciar nova triagem');
  });
});

describe('Preparando o cenário: o coração muda para a cor do cenário', () => {
  // Com duração de 1ms e step-end, o Chrome terminava a animação em 0,999… e o coração ficava ultramar.
  test('a troca de cor é instantânea, presa ao fim por forwards', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync(new URL('./resultado.css', import.meta.url), 'utf8');
    expect(css).toMatch(/preparo-troca 0s var\(--cheio\) forwards/);
    expect(css).toMatch(/@keyframes preparo-troca \{\s*to \{\s*background: var\(--c\);/);
  });
});
