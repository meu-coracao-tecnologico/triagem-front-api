import type { Respostas } from './tipos';

/** Mensagens de campo obrigatório (Fase 2, seção 1.3; regra 3.5.2). */
export const MSG = {
  responda: 'Responda esta pergunta para continuar.',
  idade: 'Informe a sua idade para continuar.',
} as const;

export type Erros = Partial<Record<keyof Respostas, string>>;

export function errosPerfil(r: Respostas): Erros {
  const e: Erros = {};
  if (r.idade === undefined) e.idade = MSG.idade;
  if (!r.sexo) e.sexo = MSG.responda;
  return e;
}

/** Regra 3.5.1: a triagem é só para 18 anos ou mais. */
export const menorDeIdade = (r: Respostas) => r.idade !== undefined && r.idade < 18;

/** Perguntas da dor (seção 3.3 e irradiação): só existem com dor no peito (regra 3.5.3). */
export const CAMPOS_DOR = [
  'dorAtual',
  'tempoDor',
  'intensidade',
  'inicioRepentino',
  'irradiacao',
] as const;

/** Etapa 3: perguntas gerais sempre; as da dor só com dor no peito. O local da irradiação é opcional. */
export function errosSintomas(r: Respostas): Erros {
  const e: Erros = {};
  if (!r.dorNoPeito) e.dorNoPeito = MSG.responda;
  if (r.dorNoPeito === 'sim')
    for (const campo of CAMPOS_DOR) if (!r[campo]) e[campo] = MSG.responda;
  for (const campo of ['faltaDeAr', 'suorFrio', 'tontura', 'palpitacoes', 'desmaio'] as const) {
    if (!r[campo]) e[campo] = MSG.responda;
  }
  return e;
}

/** Resposta de dor no peito ou irradiação. "Não" apaga as respostas que dependiam do "Sim". */
export function mudancaDor(
  campo: 'dorNoPeito' | 'irradiacao',
  valor: 'sim' | 'nao',
): Partial<Respostas> {
  if (valor === 'sim') return { [campo]: valor };
  if (campo === 'irradiacao') return { irradiacao: valor, localIrradiacao: undefined };
  return {
    dorNoPeito: valor,
    ...Object.fromEntries(CAMPOS_DOR.map((c) => [c, undefined])),
    localIrradiacao: undefined,
  };
}

/** Etapa 4: os dois fatores são obrigatórios; Não sei é uma resposta válida. */
export function errosFatores(r: Respostas): Erros {
  const e: Erros = {};
  for (const campo of ['hipertensao', 'diabetes'] as const) {
    if (!['sim', 'nao', 'naosabe'].includes(r[campo] ?? '')) e[campo] = MSG.responda;
  }
  return e;
}
