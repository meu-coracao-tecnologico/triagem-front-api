import { useState } from 'react';
import { Botao } from '../componentes/Botao';
import { focarPrimeiroErro } from '../componentes/foco';
import { Moldura } from '../componentes/Moldura';
import { PerguntaOpcoes } from '../componentes/PerguntaOpcoes';
import { NUMERO } from '../etapas';
import { PERGUNTA_DESMAIO, PERGUNTA_DOR, PERGUNTAS_GERAIS, SIM_NAO, SIM_NAO_NAOSEI } from '../textos';
import type { Respostas } from '../tipos';
import { errosSintomas } from '../validacao';

interface Props {
  respostas: Respostas;
  responder: (mudanca: Partial<Respostas>) => void;
  aoVoltar: () => void;
  aoContinuar: () => void;
  aoCancelar: () => void;
}

/** Etapa 3: sinais e sintomas (Fase 2, seções 3.2 e 3.3). */
export function Sintomas({ respostas, responder, aoVoltar, aoContinuar, aoCancelar }: Props) {
  const [tentou, setTentou] = useState(false);
  const erros = tentou ? errosSintomas(respostas) : {};

  function continuar() {
    if (Object.keys(errosSintomas(respostas)).length) {
      setTentou(true);
      focarPrimeiroErro();
      return;
    }
    aoContinuar();
  }

  return (
    <Moldura
      numero={NUMERO.sintomas}
      titulo="Como você está agora"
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
      <PerguntaOpcoes nome="dorNoPeito" pergunta={PERGUNTA_DOR} opcoes={SIM_NAO} valor={respostas.dorNoPeito} aoMudar={(dorNoPeito) => responder({ dorNoPeito })} erro={erros.dorNoPeito} />
      {(Object.keys(PERGUNTAS_GERAIS) as (keyof typeof PERGUNTAS_GERAIS)[]).map((campo) => (
        <PerguntaOpcoes
          key={campo}
          nome={campo}
          pergunta={PERGUNTAS_GERAIS[campo]}
          opcoes={SIM_NAO}
          valor={respostas[campo]}
          aoMudar={(v) => responder({ [campo]: v })}
          erro={erros[campo]}
        />
      ))}
      <PerguntaOpcoes nome="desmaio" pergunta={PERGUNTA_DESMAIO} opcoes={SIM_NAO_NAOSEI} valor={respostas.desmaio} aoMudar={(desmaio) => responder({ desmaio })} erro={erros.desmaio} />
    </Moldura>
  );
}
