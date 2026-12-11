import type { ButtonHTMLAttributes } from 'react';

/** principal = ultramar cheio (Continuar); secundario = contorno tinta (Voltar); escuro = tinta cheio. */
export type Variante = 'principal' | 'secundario' | 'escuro';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante };

export function Botao({ variante = 'principal', className, type = 'button', ...resto }: Props) {
  return (
    <button
      type={type}
      className={`botao botao-${variante}${className ? ` ${className}` : ''}`}
      {...resto}
    />
  );
}
