import { MensagemErro } from './MensagemErro';
import { soDigitos } from './soDigitos';

interface Props {
  id: string;
  rotulo: string;
  valor: number | undefined;
  aoMudar: (valor: number | undefined) => void;
  unidade?: string;
  erro?: string;
}

/** Número inteiro em fonte mono (idade). type="text" com teclado numérico evita "e", vírgula e rolagem do type="number". */
export function CampoNumero({ id, rotulo, valor, aoMudar, unidade, erro }: Props) {
  const idErro = `${id}-erro`;
  return (
    <div className={erro ? 'pergunta com-erro' : 'pergunta'}>
      <label htmlFor={id} className="pergunta-texto">
        {rotulo}
      </label>
      <div className="campo-numero">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={valor ?? ''}
          onChange={(e) => aoMudar(soDigitos(e.target.value))}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? idErro : undefined}
        />
        {unidade && <span className="campo-unidade">{unidade}</span>}
      </div>
      {erro && <MensagemErro id={idErro}>{erro}</MensagemErro>}
    </div>
  );
}
