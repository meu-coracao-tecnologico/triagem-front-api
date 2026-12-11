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
export const PERGUNTA_DESMAIO =
  'Você apresentou desmaio ou perda de consciência junto com os sintomas?';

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

/**
 * Orientação de cada cenário: coluna "Orientação proposta" da tabela 3.4 da Fase 2, falando com "você".
 * Título e rótulo de cada cenário ficam em src/tokens.ts (cenarios).
 */
export const ORIENTACAO = {
  verde:
    'Mantenha o acompanhamento periódico da sua saúde. Este resultado não significa ausência de doença.',
  amarelo:
    'Procure avaliação de um profissional de saúde, sem adiar o atendimento se os sintomas piorarem.',
  vermelho:
    'Procure atendimento de emergência imediatamente. Em situação de emergência, ligue para o SAMU pelo 192.',
} as const;

/** Avisos de toda tela de resultado (constituição, princípio II; RNF03). Não encurte. */
export const AVISO_DIAGNOSTICO =
  'Este sistema não emite diagnóstico e não substitui a avaliação médica. Em caso de emergência, ligue 192 (SAMU).';
export const AVISO_CENARIO =
  'Este cenário foi escolhido manualmente para a demonstração e não é uma classificação das suas respostas. ' +
  'A Matriz de Decisão v1 não tem validação de profissional de saúde e serve só como meio de teste.';
