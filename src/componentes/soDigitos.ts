/** Fica só com os dígitos (até 3). Vazio vira undefined. */
export function soDigitos(texto: string): number | undefined {
  const d = texto.replace(/\D/g, '').slice(0, 3);
  return d === '' ? undefined : Number(d);
}
