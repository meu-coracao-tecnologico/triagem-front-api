interface Props {
  id: string;
  rotulo: string;
  apoio?: string;
  valor: string | undefined;
  aoMudar: (valor: string | undefined) => void;
}

/** Texto curto e opcional. autoComplete desligado: o navegador não guarda o que foi digitado. */
export function CampoTexto({ id, rotulo, apoio, valor, aoMudar }: Props) {
  return (
    <div className="pergunta">
      <label htmlFor={id} className="pergunta-texto">
        {rotulo}
      </label>
      {apoio && (
        <p id={`${id}-apoio`} className="pergunta-apoio">
          {apoio}
        </p>
      )}
      <input
        id={id}
        className="campo-texto"
        type="text"
        autoComplete="off"
        maxLength={60}
        value={valor ?? ''}
        onChange={(e) => aoMudar(e.target.value || undefined)}
        aria-describedby={apoio ? `${id}-apoio` : undefined}
      />
    </div>
  );
}
