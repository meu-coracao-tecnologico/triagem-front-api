import { useState } from 'react';
import { Botao } from '../componentes/Botao';
import { CampoNumero } from '../componentes/CampoNumero';
import { focarPrimeiroErro } from '../componentes/foco';
import { Moldura } from '../componentes/Moldura';
import { PerguntaOpcoes } from '../componentes/PerguntaOpcoes';
import { NUMERO } from '../etapas';
import type { Respostas } from '../tipos';
import { errosPerfil } from '../validacao';

/** Lista provisória: a Fase 2 diz só "opções disponíveis no formulário"; a equipe fecha na issue #6. */
const SEXO = [
  { valor: 'feminino', rotulo: 'Feminino' },
  { valor: 'masculino', rotulo: 'Masculino' },
  { valor: 'prefiro-nao-informar', rotulo: 'Prefiro não informar' },
] as const;

interface Props {
  respostas: Respostas;
  responder: (mudanca: Partial<Respostas>) => void;
  aoVoltar: () => void;
  aoContinuar: () => void;
  aoCancelar: () => void;
}

/** Etapa 2: idade e sexo, os dois obrigatórios. */
export function Perfil({ respostas, responder, aoVoltar, aoContinuar, aoCancelar }: Props) {
  const [tentou, setTentou] = useState(false);
  const erros = tentou ? errosPerfil(respostas) : {};

  function continuar() {
    if (Object.keys(errosPerfil(respostas)).length) {
      setTentou(true);
      focarPrimeiroErro();
      return;
    }
    aoContinuar();
  }

  return (
    <Moldura
      numero={NUMERO.perfil}
      titulo="Sobre você"
      apoio="Duas perguntas rápidas. Nada fica salvo."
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
      <CampoNumero id="idade" rotulo="Qual a sua idade?" unidade="anos" valor={respostas.idade} aoMudar={(idade) => responder({ idade })} erro={erros.idade} />
      <PerguntaOpcoes nome="sexo" pergunta="Sexo" opcoes={SEXO} valor={respostas.sexo} aoMudar={(sexo) => responder({ sexo })} erro={erros.sexo} empilhar />
    </Moldura>
  );
}
