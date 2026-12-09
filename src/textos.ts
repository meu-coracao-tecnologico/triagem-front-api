/**
 * Perguntas e opções copiadas da Fase 2 (seções 1.2, 3.2 e 3.3).
 * Não reescreva texto clínico aqui sem issue.
 */

export const SIM_NAO = [
  { valor: 'sim', rotulo: 'Sim' },
  { valor: 'nao', rotulo: 'Não' },
] as const;

export const SIM_NAO_NAOSEI = [...SIM_NAO, { valor: 'naosabe', rotulo: 'Não sei' }] as const;

/** Perguntas gerais de sinais e sintomas (etapa 3). */
export const PERGUNTAS_GERAIS = {
  faltaDeAr: 'Você apresenta falta de ar?',
  suorFrio: 'Você apresenta suor frio?',
  tontura: 'Você apresenta tontura?',
  palpitacoes: 'Você apresenta palpitações?',
} as const;

export const PERGUNTA_DOR = 'Você apresenta dor no peito?';
export const PERGUNTA_DESMAIO = 'Você apresentou desmaio ou perda de consciência junto com os sintomas?';
