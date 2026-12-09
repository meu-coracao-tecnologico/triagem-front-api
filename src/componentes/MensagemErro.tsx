import type { ReactNode } from 'react';

/** Erro em texto direto. O campo aponta para o id com aria-describedby. */
export function MensagemErro({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="erro">
      {children}
    </p>
  );
}
