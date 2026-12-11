/**
 * Tipos do contrato com a triagem-api.
 * Cópia de src/matriz.ts e src/http.ts do repositório triagem-api:
 * se o formato mudar lá, atualize aqui também.
 */

export type SimNao = 'sim' | 'nao';
export type SimNaoNaoSabe = 'sim' | 'nao' | 'naosabe';
export type Nivel = 'vermelho' | 'amarelo' | 'verde';

/** Respostas do formulário. O que não foi respondido fica undefined. */
export interface Respostas {
  idade?: number;
  sexo?: string;
  dorNoPeito?: SimNao;
  dorAtual?: SimNao;
  tempoDor?: 'menos15' | '15oumais' | 'naosabe';
  intensidade?: 'leve' | 'moderada' | 'intensa' | 'naosabe';
  inicioRepentino?: SimNaoNaoSabe;
  irradiacao?: SimNao;
  localIrradiacao?: string;
  faltaDeAr?: SimNao;
  suorFrio?: SimNao;
  tontura?: SimNao;
  palpitacoes?: SimNao;
  desmaio?: SimNaoNaoSabe;
  hipertensao?: SimNaoNaoSabe;
  diabetes?: SimNaoNaoSabe;
}

/** Resposta de POST /api/triagem. */
export interface ResultadoTriagem {
  modoTeste: true;
  elegivel: boolean;
  nivel: Nivel | null;
  criterios: string[];
  fatoresDeRisco: string[];
  pendentes: string[];
  orientacao: string | null;
  matrizVersao: string;
  matrizValidada: boolean;
  /** Mostrar todos na tela, sem exceção. */
  avisos: string[];
}

/** Corpo de erro da API. */
export interface ErroApi {
  erro: string;
  modoTeste: true;
  avisos: string[];
}

export const CAMPOS: (keyof Respostas)[] = [
  'idade',
  'sexo',
  'dorNoPeito',
  'dorAtual',
  'tempoDor',
  'intensidade',
  'inicioRepentino',
  'irradiacao',
  'localIrradiacao',
  'faltaDeAr',
  'suorFrio',
  'tontura',
  'palpitacoes',
  'desmaio',
  'hipertensao',
  'diabetes',
];
