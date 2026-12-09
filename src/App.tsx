import { useState } from 'react';
import { Botao } from './componentes/Botao';
import { NUMERO, type Etapa } from './etapas';
import { EmConstrucao } from './telas/EmConstrucao';
import { Encerrado } from './telas/Encerrado';
import { CapaSaindo, Inicio } from './telas/Inicio';
import { Perfil } from './telas/Perfil';
import { Resultado } from './telas/Resultado';
import { Sintomas } from './telas/Sintomas';
import { cenarios, movimentoReduzido, type Cenario } from './tokens';
import type { Respostas } from './tipos';
import { menorDeIdade } from './validacao';

/**
 * Etapa atual e respostas ficam só aqui, no estado do React (RNF02).
 * Nada vai para localStorage, sessionStorage, cookies ou URL.
 */
export default function App() {
  const [etapa, setEtapa] = useState<Etapa>('inicio');
  const [respostas, setRespostas] = useState<Respostas>({});
  const [cenario, setCenario] = useState<Cenario>();
  /** A capa se partindo por cima da etapa seguinte. */
  const [capaSaindo, setCapaSaindo] = useState(false);

  /** Apaga as respostas e volta para a tela inicial. */
  function limparTudo() {
    setRespostas({});
    setEtapa('inicio');
  }

  /** Revisão → resultado. Ao escolher o cenário, as respostas são descartadas (Fase 2, seção 1.3). */
  function verCenario(c: Cenario) {
    setRespostas({});
    setCenario(c);
    setEtapa('resultado');
  }

  function responder(mudanca: Partial<Respostas>) {
    setRespostas((r) => ({ ...r, ...mudanca }));
  }

  // Telas ainda em construção: cada uma sai quando a issue dela for resolvida.
  const telas: Record<Etapa, React.ReactNode> = {
    inicio: (
      <Inicio
        aoIniciar={() => {
          setEtapa('perfil');
          setCapaSaindo(!movimentoReduzido());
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
    fatores: <EmConstrucao numero={NUMERO.fatores} titulo="Fatores de risco" issue={9} aoVoltar={() => setEtapa('sintomas')} aoContinuar={() => setEtapa('revisao')} />,
    revisao: (
      // Provisório até a #10: só os três cenários, para chegar ao resultado.
      <EmConstrucao numero={NUMERO.revisao} titulo="Confira" issue={10} aoVoltar={() => setEtapa('fatores')}>
        {(['verde', 'amarelo', 'vermelho'] as const).map((c) => (
          <Botao key={c} variante="secundario" className="cenario-provisorio" onClick={() => verCenario(c)}>
            {cenarios[c].titulo}
          </Botao>
        ))}
      </EmConstrucao>
    ),
    resultado: cenario && (
      <Resultado
        cenario={cenario}
        aoEncerrar={limparTudo}
        aoNovaTriagem={() => {
          limparTudo();
          setEtapa('perfil');
        }}
      />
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
