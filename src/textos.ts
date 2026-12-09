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

/** Perguntas complementares da dor (seção 3.3) e irradiação (seções 1.2 e 3.2). */
export const PERGUNTAS_DOR = {
  dorAtual: { pergunta: 'A dor no peito está acontecendo neste momento?', opcoes: SIM_NAO },
  tempoDor: {
    pergunta: 'Há quanto tempo a dor começou?',
    opcoes: [
      { valor: 'menos15', rotulo: 'Menos de 15 minutos' },
      { valor: '15oumais', rotulo: '15 minutos ou mais' },
      { valor: 'naosabe', rotulo: 'Não sei' },
    ],
  },
  intensidade: {
    pergunta: 'Como você classificaria a intensidade da dor?',
    opcoes: [
      { valor: 'leve', rotulo: 'Leve' },
      { valor: 'moderada', rotulo: 'Moderada' },
      { valor: 'intensa', rotulo: 'Intensa' },
      { valor: 'naosabe', rotulo: 'Não sei' },
    ],
  },
  inicioRepentino: { pergunta: 'A dor começou de forma repentina?', opcoes: SIM_NAO_NAOSEI },
} as const;

export const PERGUNTA_IRRADIACAO = 'A dor se espalha para outra região?';
export const PERGUNTA_LOCAL = 'Para onde a dor se espalha?';
