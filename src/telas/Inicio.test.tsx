import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import { Capa } from './Inicio';

describe('Tela inicial', () => {
  const h = renderToStaticMarkup(<Capa aoIniciar={() => {}} />);
  const texto = h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

  test('diz o que é e para quem é', () => {
    expect(texto).toContain('Triagem educativa');
    expect(texto).toContain('18 anos ou mais');
  });

  test('avisa que não é diagnóstico e que, em urgência, não se espera a triagem', () => {
    expect(texto).toContain('Não é diagnóstico');
    expect(texto).toContain('Em urgência, não espere: ligue 192');
  });

  test('nota de privacidade', () => {
    expect(texto).toContain('Sem nome, CPF ou contato');
    expect(texto).toContain('Nada fica salvo');
  });

  test('"Iniciar triagem" é o único botão', () => {
    expect(h.match(/<button/g)).toHaveLength(1);
    expect(texto).toContain('Iniciar triagem');
  });
});
