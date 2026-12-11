import { Botao } from '../componentes/Botao';
import { Moldura } from '../componentes/Moldura';
import { NUMERO } from '../etapas';

/** Menor de 18 anos: a triagem para sem nível (regra 3.5.1). Texto centralizado, exceção aprovada no guia. */
export function Encerrado({
  aoVoltarAoInicio,
  aoNovaTriagem,
  avisos = [],
}: {
  aoVoltarAoInicio: () => void;
  aoNovaTriagem?: () => void;
  avisos?: readonly string[];
}) {
  return (
    <Moldura
      className="encerrado"
      numero={NUMERO.encerrado}
      titulo="Triagem encerrada"
      rodape={
        <>
          <Botao variante={aoNovaTriagem ? 'secundario' : 'escuro'} onClick={aoVoltarAoInicio}>
            Voltar ao início
          </Botao>
          {aoNovaTriagem && (
            <Botao variante="escuro" onClick={aoNovaTriagem}>
              Iniciar nova triagem
            </Botao>
          )}
        </>
      }
    >
      {avisos.map((aviso, i) => (
        <div className="aviso" key={`${i}-${aviso}`}>
          <p>{aviso}</p>
        </div>
      ))}
      <p className="orientacao">Esta triagem é para pessoas com 18 anos ou mais.</p>
      <p className="apoio">
        Nenhum nível de alerta foi gerado e as respostas foram apagadas. Se estiver sentindo dor no
        peito agora, procure atendimento ou ligue <strong className="mono">192</strong>.
      </p>
    </Moldura>
  );
}
