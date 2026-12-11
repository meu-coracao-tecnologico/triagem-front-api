/**
 * Configuração do front. Os valores vêm de variáveis de ambiente do Vite
 * (arquivo .env.local no seu computador, ou Environment Variables na Vercel).
 */

/** Endereço da triagem-api, sem barra no final. */
export const API_URL: string = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
);

/**
 * Liga o envio das respostas para a API. Só para testes da equipe, com
 * respostas fictícias. Na demonstração com participantes fica desligado e o
 * app mostra apenas os cenários escolhidos manualmente.
 */
export const MODO_TESTE: boolean = import.meta.env.VITE_MODO_TESTE === 'true';
