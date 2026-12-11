/** Etapas do fluxo (Fase 2, seção 1.2). 'encerrado' é o fim para menores de 18 anos. */
export type Etapa =
  'inicio' | 'perfil' | 'sintomas' | 'fatores' | 'revisao' | 'resultado' | 'encerrado';

/** Número mostrado no cabeçalho (0N/06). A triagem encerrada para na etapa do perfil. */
export const NUMERO: Record<Etapa, number> = {
  inicio: 1,
  perfil: 2,
  sintomas: 3,
  fatores: 4,
  revisao: 5,
  resultado: 6,
  encerrado: 2,
};
