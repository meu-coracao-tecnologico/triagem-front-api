/**
 * Tokens de design: Meu Coração é Tecnológico
 * Espelho em TypeScript das variáveis de src/index.css.
 * No CSS, use as variáveis (var(--cor-tinta)). Use este arquivo só quando o
 * valor precisar estar no código, como em testes, SVG ou na animação do resultado.
 * Fonte: docs/guia-de-design.md. Se mudar um valor, mude nos dois lugares.
 */

export const cores = {
  papel: '#f4f2ed',
  tinta: '#111111',
  tinta2: '#55524c',
  linha: '#bdb8ae',
  marca: '#2b35c8',
  marcaClaro: '#e4e6fa',
  verde: '#1c6b3c',
  amarelo: '#f0c419',
  vermelho: '#b3261e',
} as const;

export type Cenario = 'verde' | 'amarelo' | 'vermelho';

/**
 * Como cada cenário aparece na revisão e no resultado (tela inteira na cor).
 * O nome sempre aparece escrito: a cor nunca fala sozinha.
 * Textos da coluna "Orientação proposta" da tabela 3.4 do PDF da Fase 2.
 */
export const cenarios: Record<
  Cenario,
  { rotulo: string; titulo: string; fundo: string; texto: string }
> = {
  verde: {
    rotulo: 'VERDE',
    titulo: 'Orientação preventiva',
    fundo: cores.verde,
    texto: cores.papel,
  },
  amarelo: {
    rotulo: 'AMARELO',
    titulo: 'Avaliação não emergencial',
    fundo: cores.amarelo,
    texto: cores.tinta,
  },
  vermelho: {
    rotulo: 'VERMELHO',
    titulo: 'Atendimento imediato',
    fundo: cores.vermelho,
    texto: cores.papel,
  },
};

export const fontes = {
  nome: "'Big Shoulders Display', 'Arial Narrow', sans-serif",
  frase: "'Instrument Serif', Georgia, serif",
  texto: "'Atkinson Hyperlegible Next', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  mono: "'Atkinson Hyperlegible Mono', ui-monospace, Menlo, Consolas, monospace",
} as const;

/** Espaçamentos permitidos, em px. */
export const espacos = [8, 16, 24, 48, 96] as const;

/** Motion em stop motion a 12 quadros por segundo (seção 8 do guia), em ms. */
export const motion = {
  quadro: 1000 / 12,
  hover: 120,
  encher: 1100,
  segurarCheio: 2 * (1000 / 12),
  expandir: 500,
  rasgo: 750,
  loopCapa: 2000,
} as const;

/** true quando a pessoa pediu menos movimento no sistema: pule as animações. */
/** Tela larga: a capa repete o papel de lado e não se parte (mesmo valor do @media em telas/capa.css). */
export function telaLarga(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(min-aspect-ratio: 3/4)').matches;
}

export function movimentoReduzido(): boolean {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
