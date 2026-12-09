import { useState } from 'react';
import { NUMERO, type Etapa } from './etapas';
import { EmConstrucao } from './telas/EmConstrucao';
import { CapaSaindo, Inicio } from './telas/Inicio';
import { movimentoReduzido } from './tokens';
import type { Respostas } from './tipos';

/**
 * Etapa atual e respostas ficam só aqui, no estado do React (RNF02).
 * Nada vai para localStorage, sessionStorage, cookies ou URL.
 */
export default function App() {
  const [etapa, setEtapa] = useState<Etapa>('inicio');
  // As telas leem `respostas` a partir da #6 (perfil).
  const [, setRespostas] = useState<Respostas>({});
  /** A capa se partindo por cima da etapa seguinte. */
  const [capaSaindo, setCapaSaindo] = useState(false);

  /** Apaga as respostas e volta para a tela inicial. */
  function limparTudo() {
    setRespostas({});
    setEtapa('inicio');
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
    perfil: <EmConstrucao numero={NUMERO.perfil} titulo="Sobre você" issue={6} aoVoltar={limparTudo} aoContinuar={() => setEtapa('sintomas')} />,
    sintomas: <EmConstrucao numero={NUMERO.sintomas} titulo="Como você está agora" issue={7} aoVoltar={() => setEtapa('perfil')} aoContinuar={() => setEtapa('fatores')} />,
    fatores: <EmConstrucao numero={NUMERO.fatores} titulo="Fatores de risco" issue={9} aoVoltar={() => setEtapa('sintomas')} aoContinuar={() => setEtapa('revisao')} />,
    revisao: <EmConstrucao numero={NUMERO.revisao} titulo="Confira" issue={10} aoVoltar={() => setEtapa('fatores')} />,
    resultado: <EmConstrucao numero={NUMERO.resultado} titulo="Resultado" issue={12} aoVoltar={limparTudo} />,
    encerrado: <EmConstrucao numero={NUMERO.encerrado} titulo="Triagem encerrada" issue={6} aoVoltar={limparTudo} />,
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
