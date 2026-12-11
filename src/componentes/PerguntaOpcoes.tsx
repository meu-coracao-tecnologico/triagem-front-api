import { MensagemErro } from './MensagemErro';

export interface Opcao<T extends string> {
  valor: T;
  rotulo: string;
}

interface Props<T extends string> {
  /** Nome do campo em Respostas; também vira o name dos radios e a base do id do erro. */
  nome: string;
  pergunta: string;
  opcoes: readonly Opcao<T>[];
  valor: T | undefined;
  aoMudar: (valor: T) => void;
  erro?: string;
  /** Opções uma embaixo da outra, para textos longos. */
  empilhar?: boolean;
}

/** Pergunta de escolha única (Sim / Não / Não sei...). Radios de verdade: setas e Tab funcionam. */
export function PerguntaOpcoes<T extends string>({
  nome,
  pergunta,
  opcoes,
  valor,
  aoMudar,
  erro,
  empilhar,
}: Props<T>) {
  const idErro = `${nome}-erro`;
  return (
    <fieldset
      className={erro ? 'pergunta com-erro' : 'pergunta'}
      aria-describedby={erro ? idErro : undefined}
    >
      <legend className="pergunta-texto">{pergunta}</legend>
      <div className={empilhar ? 'opcoes opcoes-coluna' : 'opcoes'}>
        {opcoes.map((o) => (
          <label key={o.valor} className="opcao">
            <input
              type="radio"
              name={nome}
              value={o.valor}
              checked={valor === o.valor}
              onChange={() => aoMudar(o.valor)}
            />
            <span>{o.rotulo}</span>
          </label>
        ))}
      </div>
      {erro && <MensagemErro id={idErro}>{erro}</MensagemErro>}
    </fieldset>
  );
}
