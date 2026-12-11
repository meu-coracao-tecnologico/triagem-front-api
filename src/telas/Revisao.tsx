import { useState } from 'react';
import { Botao } from '../componentes/Botao';
import { Moldura } from '../componentes/Moldura';
import type { Opcao } from '../componentes/PerguntaOpcoes';
import { NUMERO, type Etapa } from '../etapas';
import {
  PERGUNTA_DESMAIO,
  PERGUNTA_DOR,
  PERGUNTA_IRRADIACAO,
  PERGUNTA_LOCAL,
  PERGUNTAS_DOR,
  PERGUNTAS_GERAIS,
  SIM_NAO,
  SIM_NAO_NAOSEI,
} from '../textos';
import type { Respostas, ResultadoTriagem } from '../tipos';
import { cenarios, type Cenario } from '../tokens';
import './revisao.css';
import { EnvioTeste } from './EnvioTeste';

type EtapaEdicao = Extract<Etapa, 'perfil' | 'sintomas' | 'fatores'>;
type Linha = [pergunta: string, resposta: string];

interface Props {
  respostas: Respostas;
  aoEditar: (etapa: EtapaEdicao) => void;
  aoVoltar: () => void;
  aoCancelar: () => void;
  aoCenario: (cenario: Cenario) => void;
  aoResultado: (resultado: ResultadoTriagem) => void;
}

const rotulo = (valor: string | undefined, opcoes: readonly Opcao<string>[]) =>
  opcoes.find((o) => o.valor === valor)?.rotulo ?? 'Não informado';

export function Revisao({
  respostas,
  aoEditar,
  aoVoltar,
  aoCancelar,
  aoCenario,
  aoResultado,
}: Props) {
  const [escolhido, setEscolhido] = useState<Cenario>();
  const sintomas: Linha[] = [[PERGUNTA_DOR, rotulo(respostas.dorNoPeito, SIM_NAO)]];
  if (respostas.dorNoPeito === 'sim') {
    for (const campo of Object.keys(PERGUNTAS_DOR) as (keyof typeof PERGUNTAS_DOR)[]) {
      sintomas.push([
        PERGUNTAS_DOR[campo].pergunta,
        rotulo(respostas[campo], PERGUNTAS_DOR[campo].opcoes),
      ]);
    }
    sintomas.push([PERGUNTA_IRRADIACAO, rotulo(respostas.irradiacao, SIM_NAO)]);
    if (respostas.irradiacao === 'sim')
      sintomas.push([PERGUNTA_LOCAL, respostas.localIrradiacao || 'Não informado (opcional)']);
  }
  for (const campo of Object.keys(PERGUNTAS_GERAIS) as (keyof typeof PERGUNTAS_GERAIS)[]) {
    sintomas.push([PERGUNTAS_GERAIS[campo], rotulo(respostas[campo], SIM_NAO)]);
  }
  sintomas.push([PERGUNTA_DESMAIO, rotulo(respostas.desmaio, SIM_NAO_NAOSEI)]);

  const blocos: { titulo: string; etapa: EtapaEdicao; linhas: Linha[] }[] = [
    {
      titulo: 'Perfil',
      etapa: 'perfil',
      linhas: [
        ['Idade', respostas.idade === undefined ? 'Não informado' : `${respostas.idade} anos`],
        [
          'Sexo',
          rotulo(respostas.sexo, [
            { valor: 'masculino', rotulo: 'Masculino' },
            { valor: 'feminino', rotulo: 'Feminino' },
            { valor: 'prefiro-nao-dizer', rotulo: 'Prefiro não dizer' },
          ]),
        ],
      ],
    },
    { titulo: 'Sinais e sintomas', etapa: 'sintomas', linhas: sintomas },
    {
      titulo: 'Fatores de risco',
      etapa: 'fatores',
      linhas: [
        ['Hipertensão', rotulo(respostas.hipertensao, SIM_NAO_NAOSEI)],
        ['Diabetes', rotulo(respostas.diabetes, SIM_NAO_NAOSEI)],
      ],
    },
  ];

  return (
    <Moldura
      numero={NUMERO.revisao}
      titulo="Confira suas respostas"
      aoCancelar={aoCancelar}
      rodape={
        <>
          <Botao variante="secundario" onClick={aoVoltar}>
            Voltar
          </Botao>
          <Botao disabled={!escolhido} onClick={() => escolhido && aoCenario(escolhido)}>
            Ver cenário
          </Botao>
        </>
      }
    >
      {blocos.map(({ titulo, etapa, linhas }) => (
        <section className="revisao-bloco" key={etapa} aria-labelledby={`resumo-${etapa}`}>
          <div className="revisao-cabecalho">
            <h2 id={`resumo-${etapa}`}>{titulo}</h2>
            <Botao
              variante="secundario"
              aria-label={`Editar ${titulo.toLowerCase()}`}
              onClick={() => aoEditar(etapa)}
            >
              Editar
            </Botao>
          </div>
          <dl className="revisao-resumo">
            {linhas.map(([pergunta, resposta]) => (
              <div key={pergunta}>
                <dt>{pergunta}</dt>
                <dd className={pergunta === 'Idade' ? 'mono' : undefined}>{resposta}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section className="revisao-cenarios" aria-labelledby="escolha-cenario">
        <h2 id="escolha-cenario">Escolha um cenário</h2>
        <p className="apoio">
          Escolha manual para a demonstração. Não é uma classificação das suas respostas.
        </p>
        {(Object.keys(cenarios) as Cenario[]).map((c) => (
          <Botao
            key={c}
            variante="secundario"
            className={`revisao-cenario revisao-${c}`}
            aria-pressed={escolhido === c}
            onClick={() => setEscolhido(c)}
          >
            <span>{cenarios[c].titulo}</span>
            <span className="mono">
              {cenarios[c].rotulo}
              {escolhido === c && <span className="revisao-escolhido">ESCOLHIDO</span>}
            </span>
          </Botao>
        ))}
      </section>
      <EnvioTeste respostas={respostas} aoResultado={aoResultado} />
    </Moldura>
  );
}
