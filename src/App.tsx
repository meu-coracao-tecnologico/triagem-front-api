import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MODO_TESTE } from './config';
import type { Etapa } from './etapas';
import { Fatores } from './telas/Fatores';
import { Encerrado } from './telas/Encerrado';
import { CapaSaindo, Inicio } from './telas/Inicio';
import { Perfil } from './telas/Perfil';
import { Resultado } from './telas/Resultado';
import { ResultadoTeste } from './telas/ResultadoTeste';
import { Revisao } from './telas/Revisao';
import { Sintomas } from './telas/Sintomas';
import { movimentoReduzido, telaLarga, type Cenario } from './tokens';
import type { Respostas, ResultadoTriagem } from './tipos';
import { menorDeIdade } from './validacao';

/**
 * Etapa atual e respostas ficam só aqui, no estado do React (RNF02).
 * Nada vai para localStorage, sessionStorage, cookies ou URL.
 */
export default function App() {
  const [etapa, setEtapa] = useState<Etapa>('inicio');
  const [respostas, setRespostas] = useState<Respostas>({});
  const [cenario, setCenario] = useState<Cenario>();
  const [resultadoApi, setResultadoApi] = useState<ResultadoTriagem>();
  /** A capa se partindo por cima da etapa seguinte. */
  const [capaSaindo, setCapaSaindo] = useState(false);

  /** Apaga as respostas e o cenário e volta para a tela inicial. */
  function limparTudo() {
    setRespostas({});
    setCenario(undefined);
    setResultadoApi(undefined);
    setCapaSaindo(false);
    setEtapa('inicio');
  }

  // Sair da página apaga tudo (regra 3.5.8). Se o navegador guardar a página no cache e ela
  // voltar pelo Voltar/Avançar, o pageshow apaga de novo: nenhuma resposta antiga reaparece.
  useEffect(() => {
    function aoSair(e: PageTransitionEvent) {
      if (e.type === 'pageshow' && !e.persisted) return;
      flushSync(() => {
        setRespostas({});
        setCenario(undefined);
        setResultadoApi(undefined);
        setCapaSaindo(false);
        setEtapa('inicio');
      });
    }
    window.addEventListener('pagehide', aoSair);
    window.addEventListener('pageshow', aoSair);
    return () => {
      window.removeEventListener('pagehide', aoSair);
      window.removeEventListener('pageshow', aoSair);
    };
  }, []);

  /** Revisão → resultado. Ao escolher o cenário, as respostas são descartadas (Fase 2, seção 1.3). */
  function verCenario(c: Cenario) {
    setRespostas({});
    setResultadoApi(undefined);
    setCenario(c);
    setEtapa('resultado');
  }

  function verResultadoApi(resultado: ResultadoTriagem) {
    if (!MODO_TESTE) return;
    setRespostas({});
    setCenario(undefined);
    setResultadoApi(resultado);
    setEtapa('resultado');
  }

  function responder(mudanca: Partial<Respostas>) {
    setRespostas((r) => ({ ...r, ...mudanca }));
  }

  const telas: Record<Etapa, React.ReactNode> = {
    inicio: (
      <Inicio
        aoIniciar={() => {
          setEtapa('perfil');
          // Em tela larga o rasgo do papel não bate com os recortes da saída: troca direto
          setCapaSaindo(!movimentoReduzido() && !telaLarga());
        }}
      />
    ),
    perfil: (
      <Perfil
        respostas={respostas}
        responder={responder}
        aoVoltar={limparTudo}
        aoCancelar={limparTudo}
        aoContinuar={() => {
          if (!menorDeIdade(respostas)) return setEtapa('sintomas');
          setRespostas({});
          setEtapa('encerrado');
        }}
      />
    ),
    sintomas: (
      <Sintomas
        respostas={respostas}
        responder={responder}
        aoVoltar={() => setEtapa('perfil')}
        aoContinuar={() => setEtapa('fatores')}
        aoCancelar={limparTudo}
      />
    ),
    fatores: (
      <Fatores
        respostas={respostas}
        responder={responder}
        aoVoltar={() => setEtapa('sintomas')}
        aoContinuar={() => setEtapa('revisao')}
        aoCancelar={limparTudo}
      />
    ),
    revisao: (
      <Revisao
        respostas={respostas}
        aoEditar={setEtapa}
        aoVoltar={() => setEtapa('fatores')}
        aoCancelar={limparTudo}
        aoCenario={verCenario}
        aoResultado={verResultadoApi}
      />
    ),
    resultado:
      resultadoApi && MODO_TESTE ? (
        <ResultadoTeste
          resultado={resultadoApi}
          aoEncerrar={limparTudo}
          aoNovaTriagem={() => {
            limparTudo();
            setEtapa('perfil');
          }}
        />
      ) : (
        cenario && (
          <Resultado
            cenario={cenario}
            aoEncerrar={limparTudo}
            aoNovaTriagem={() => {
              limparTudo();
              setEtapa('perfil');
            }}
          />
        )
      ),
    encerrado: <Encerrado aoVoltarAoInicio={limparTudo} />,
  };

  return (
    <>
      <div className="faixa-teste" role="note">
        Versão de teste. Não use para diagnóstico.
      </div>
      {telas[etapa]}
      {capaSaindo && <CapaSaindo aoTerminar={() => setCapaSaindo(false)} />}
    </>
  );
}
