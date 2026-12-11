import { useState } from 'react';
import { motion, movimentoReduzido } from '../tokens';
import './capa.css';

/** A capa (pôster). Também é desenhada parada nas três partes que se separam no Começar. */
export function Capa({
  aoIniciar,
  pressionado = false,
}: {
  aoIniciar: () => void;
  pressionado?: boolean;
}) {
  return (
    <div className="capa">
      <div className="capa-papel" aria-hidden="true" />
      <div className="capa-topo">
        <span className="capa-fametro">
          <img src="/fametro-icone-papel.svg" alt="" />
          FAMETRO · Extensão
        </span>
        <span aria-label="Etapa 1 de 6">01/06</span>
      </div>
      {/* Sem espaços entre as partes: o desenho controla o espaço; o nome lido vem do aria-label */}
      <h1 className="capa-nome" aria-label="Meu Coração é Tecnológico">
        <span className="capa-l1">
          Meu
          <img className="capa-coracao" src="/simbolo-papel.svg" alt="" />
        </span>
        <span className="capa-l2">Coração</span>
        <span className="capa-e">é</span>
        <span className="capa-l3">Tecnológico</span>
      </h1>
      <p className="capa-frase">
        na rua, no sol, sem guardar <span className="capa-nenhuma">nenhuma</span> resposta.
      </p>
      <ul className="capa-info">
        <li>Triagem educativa · 18 anos ou mais</li>
        <li>Não é diagnóstico</li>
        <li>Em urgência, não espere: ligue 192</li>
        <li>Sem nome, CPF ou contato</li>
        <li>Nada fica salvo</li>
      </ul>
      <button
        type="button"
        className={pressionado ? 'capa-botao pressionado' : 'capa-botao'}
        onClick={aoIniciar}
      >
        <span>Iniciar triagem</span>
        <span className="capa-tempo">5 min</span>
      </button>
    </div>
  );
}

/** Etapa 1. O botão inverte por 2 quadros antes de seguir (guia, seção 8). */
export function Inicio({ aoIniciar }: { aoIniciar: () => void }) {
  const [pressionado, setPressionado] = useState(false);

  function iniciar() {
    if (movimentoReduzido()) return aoIniciar();
    setPressionado(true);
    setTimeout(aoIniciar, 2 * motion.quadro);
  }

  return (
    <div className="capa-caixa">
      <Capa aoIniciar={iniciar} pressionado={pressionado} />
    </div>
  );
}

/** A capa se partindo pelo rasgo em cima da tela "Sobre você" (guia, seção 8). Some sozinha no fim. */
export function CapaSaindo({ aoTerminar }: { aoTerminar: () => void }) {
  return (
    <div className="capa-caixa capa-saindo" aria-hidden="true" inert>
      {(['cima', 'baixo', 'faixa'] as const).map((parte) => (
        <div
          key={parte}
          className={`capa-parte capa-parte-${parte}`}
          onAnimationEnd={parte === 'faixa' ? aoTerminar : undefined}
        >
          <Capa aoIniciar={() => {}} />
        </div>
      ))}
    </div>
  );
}
