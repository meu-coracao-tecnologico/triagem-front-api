import type { ReactNode } from 'react';
import { Botao } from '../componentes/Botao';
import { Moldura } from '../componentes/Moldura';

interface Props {
  numero: number;
  titulo: string;
  issue: number;
  aoVoltar: () => void;
  aoContinuar?: () => void;
  children?: ReactNode;
}

/** Lugar de uma tela que ainda não existe. Sai quando a issue da tela for resolvida. */
export function EmConstrucao({ numero, titulo, issue, aoVoltar, aoContinuar, children }: Props) {
  return (
    <Moldura
      numero={numero}
      titulo={titulo}
      apoio={`Esta etapa ainda está em construção (issue #${issue}).`}
      rodape={
        <>
          <Botao variante="secundario" onClick={aoVoltar}>
            Voltar
          </Botao>
          {aoContinuar && <Botao onClick={aoContinuar}>Continuar</Botao>}
        </>
      }
    >
      {children}
    </Moldura>
  );
}
