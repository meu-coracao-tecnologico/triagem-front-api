import { MODO_TESTE } from './config';

/**
 * Ponto de partida. Cada tela do fluxo tem uma issue no GitHub:
 * inicial, perfil, sinais e sintomas, fatores de risco, revisão e resultado.
 */
export default function App() {
  return (
    <>
      <div className="faixa-teste" role="note">
        Versão de teste. Não use para diagnóstico.
      </div>
      <main className="tela">
        <h1>Meu Coração é Tecnológico</h1>
        <p className="secundario">
          Telas em construção. Veja as issues do repositório para saber o que falta.
        </p>
        <p className="secundario">
          Modo teste da equipe: <span className="mono">{MODO_TESTE ? 'ligado' : 'desligado'}</span>
        </p>
      </main>
    </>
  );
}
