/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';

/** Código do app (sem os testes): nada de respostas fora do estado do React (RNF02, LGPD). */
function arquivos(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? arquivos(join(dir, e.name))
      : /\.(ts|tsx)$/.test(e.name) && !/\.test\./.test(e.name)
        ? [join(dir, e.name)]
        : [],
  );
}
// Sem comentários: o que conta é o código que roda.
const semComentarios = (s: string) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
const codigo = arquivos(join(__dirname)).map((f) => ({
  f,
  s: semComentarios(readFileSync(f, 'utf8')),
}));

describe('nada é guardado', () => {
  test.each([
    ['localStorage', /localStorage/],
    ['sessionStorage', /sessionStorage/],
    ['indexedDB', /indexedDB/],
    ['cookies', /document\.cookie/],
    ['URL e histórico', /history\.(push|replace)State|location\.(hash|search|href)\s*=/],
    ['console', /console\./],
  ])('sem %s', (_, padrao) => {
    expect(codigo.filter(({ s }) => padrao.test(s)).map(({ f }) => f)).toEqual([]);
  });

  test('só src/api.ts faz requisição, e só para a triagem-api', () => {
    expect(
      codigo
        .filter(({ s }) => /\bfetch\b|XMLHttpRequest|sendBeacon|WebSocket|EventSource/.test(s))
        .map(({ f }) => f.replace(__dirname, '')),
    ).toEqual(['/api.ts']);
  });

  test('o App apaga tudo ao sair da página e ao voltar do cache do navegador', () => {
    const app = readFileSync(join(__dirname, 'App.tsx'), 'utf8');
    expect(app).toMatch(/addEventListener\('pagehide'/);
    expect(app).toMatch(/addEventListener\('pageshow'/);
  });
});
