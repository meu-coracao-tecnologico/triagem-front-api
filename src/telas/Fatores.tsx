import { useState } from 'react';
import { Botao } from '../componentes/Botao';
import { focarPrimeiroErro } from '../componentes/foco';
import { Moldura } from '../componentes/Moldura';
import { PerguntaOpcoes } from '../componentes/PerguntaOpcoes';
import { NUMERO } from '../etapas';
import { SIM_NAO_NAOSEI } from '../textos';
import type { Respostas } from '../tipos';
import { errosFatores } from '../validacao';

interface Props {
  respostas: Respostas;
  responder: (mudanca: Partial<Respostas>) => void;
  aoVoltar: () => void;
  aoContinuar: () => void;
  aoCancelar: () => void;
}

export function Fatores({ respostas, responder, aoVoltar, aoContinuar, aoCancelar }: Props) {
  const [tentou, setTentou] = useState(false);
  const erros = tentou ? errosFatores(respostas) : {};
  function continuar() {
    if (Object.keys(errosFatores(respostas)).length) {
      setTentou(true);
      focarPrimeiroErro();
      return;
    }
    aoContinuar();
  }
  return (
    <Moldura
      numero={NUMERO.fatores}
      titulo="Fatores de risco"
      aoCancelar={aoCancelar}
      rodape={
        <>
          <Botao variante="secundario" onClick={aoVoltar}>
            Voltar
          </Botao>
          <Botao onClick={continuar}>Continuar</Botao>
        </>
      }
    >
      <PerguntaOpcoes
        nome="hipertensao"
        pergunta="Hipertensão"
        opcoes={SIM_NAO_NAOSEI}
        valor={respostas.hipertensao}
        aoMudar={(hipertensao) => responder({ hipertensao })}
        erro={erros.hipertensao}
      />
      <PerguntaOpcoes
        nome="diabetes"
        pergunta="Diabetes"
        opcoes={SIM_NAO_NAOSEI}
        valor={respostas.diabetes}
        aoMudar={(diabetes) => responder({ diabetes })}
        erro={erros.diabetes}
      />
    </Moldura>
  );
}
