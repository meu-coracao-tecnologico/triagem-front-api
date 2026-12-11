import { Botao } from '../componentes/Botao';
import { Moldura } from '../componentes/Moldura';
import { NUMERO } from '../etapas';
import type { ResultadoTriagem } from '../tipos';
import { cenarios } from '../tokens';
import { Encerrado } from './Encerrado';
import './resultado.css';

interface Props {
  resultado: ResultadoTriagem;
  aoEncerrar: () => void;
  aoNovaTriagem: () => void;
}

/** Etapa 6 da equipe: mostra o retorno da API, sem recalcular ou escolher outro nível. */
export function ResultadoTeste({ resultado, aoEncerrar, aoNovaTriagem }: Props) {
  if (!resultado.elegivel) {
    return (
      <Encerrado
        aoVoltarAoInicio={aoEncerrar}
        aoNovaTriagem={aoNovaTriagem}
        avisos={resultado.avisos}
      />
    );
  }
  const { nivel, orientacao, avisos, criterios, pendentes } = resultado;
  return (
    <Moldura
      numero={NUMERO.resultado}
      className={nivel ? `resultado resultado-${nivel} resultado-teste` : 'resultado-teste'}
      rotulo={`Modo teste da equipe · ${nivel ?? 'sem nível'}`}
      titulo={nivel ? cenarios[nivel].titulo : 'Resultado indeterminado'}
      rodape={
        <>
          <Botao variante="secundario" onClick={aoEncerrar}>
            Encerrar
          </Botao>
          <Botao
            variante={nivel === 'vermelho' ? 'secundario' : 'escuro'}
            className="nova"
            onClick={aoNovaTriagem}
          >
            Iniciar nova triagem
          </Botao>
        </>
      }
    >
      {avisos.map((aviso, i) => (
        <div className="aviso" key={`${i}-${aviso}`}>
          <p>{aviso}</p>
        </div>
      ))}
      {orientacao && <p className="orientacao">{orientacao}</p>}
      {nivel && nivel !== 'verde' && (
        <a className={nivel === 'vermelho' ? 'ligar ligar-cheio' : 'ligar'} href="tel:192">
          Emergência: SAMU <span className="mono">192</span>
        </a>
      )}
      {criterios.length > 0 && (
        <section className="criterios-teste">
          <h2>{nivel ? 'Por que este nível' : 'Critérios retornados'}</h2>
          <ul>
            {criterios.map((criterio, i) => (
              <li key={`${i}-${criterio}`}>{criterio}</li>
            ))}
          </ul>
        </section>
      )}
      {pendentes.length > 0 && (
        <section className="criterios-teste">
          <h2>Respostas pendentes</h2>
          <ul>
            {pendentes.map((campo, i) => (
              <li key={`${i}-${campo}`}>{campo}</li>
            ))}
          </ul>
        </section>
      )}
      <p className="apagadas">As respostas do formulário já foram apagadas.</p>
    </Moldura>
  );
}
