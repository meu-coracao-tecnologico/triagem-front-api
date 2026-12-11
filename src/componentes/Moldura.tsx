import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  /** Etapa de 1 a 6, mostrada como 0N/06. */
  numero: number;
  titulo: string;
  /** Rótulo em mono acima do título (resultado). */
  rotulo?: string;
  apoio?: string;
  children?: ReactNode;
  rodape: ReactNode;
  className?: string;
  /** Mostra "Cancelar e apagar as respostas" no fim do corpo (Fase 2, seção 1.3). */
  aoCancelar?: () => void;
}

const TOTAL = 6;

/** Estrutura das telas internas (guia, seção 6): cabeçalho, progresso, corpo e rodapé. A faixa de teste fica no App. */
export function Moldura({
  numero,
  titulo,
  rotulo,
  apoio,
  children,
  rodape,
  className,
  aoCancelar,
}: Props) {
  const tituloRef = useRef<HTMLHeadingElement>(null);

  // Etapa nova: volta ao topo e leva o foco ao título, para o leitor de tela anunciar a tela.
  useEffect(() => {
    window.scrollTo(0, 0);
    tituloRef.current?.focus();
  }, [titulo]);

  return (
    <div className={className ? `moldura ${className}` : 'moldura'}>
      <header className="cabecalho">
        <span className="marca">
          <span className="marca-simbolo" aria-hidden="true" />
          Meu coração é tecnológico
        </span>
        <span className="mono" aria-label={`Etapa ${numero} de ${TOTAL}`}>
          {String(numero).padStart(2, '0')}/{String(TOTAL).padStart(2, '0')}
        </span>
      </header>
      <div className="progresso" aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, i) =>
          i + 1 < numero ? (
            <i key={i} className="feito" />
          ) : i + 1 === numero ? (
            <i key={i} className="atual" />
          ) : (
            <i key={i} />
          ),
        )}
      </div>
      <main className="corpo">
        {rotulo && <p className="rotulo">{rotulo}</p>}
        <h1 tabIndex={-1} ref={tituloRef}>
          {titulo}
        </h1>
        {apoio && <p className="apoio">{apoio}</p>}
        {children}
        {aoCancelar && (
          <button type="button" className="cancelar" onClick={aoCancelar}>
            Cancelar e apagar as respostas
          </button>
        )}
      </main>
      <footer className="rodape">{rodape}</footer>
    </div>
  );
}
