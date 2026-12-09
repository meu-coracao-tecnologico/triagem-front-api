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
