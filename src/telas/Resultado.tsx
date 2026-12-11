import { useState } from 'react';
import { Botao } from '../componentes/Botao';
import { Moldura } from '../componentes/Moldura';
import { NUMERO } from '../etapas';
import { AVISO_CENARIO, AVISO_DIAGNOSTICO, ORIENTACAO } from '../textos';
import { cenarios, movimentoReduzido, type Cenario } from '../tokens';
import './resultado.css';

const BORDAS = {
  verde: new URL('../assets/texturas/borda-rasgo-verde.png', import.meta.url).href,
  amarelo: new URL('../assets/texturas/borda-rasgo-amarelo.png', import.meta.url).href,
  vermelho: new URL('../assets/texturas/borda-rasgo-vermelho.png', import.meta.url).href,
};

interface Props {
  cenario: Cenario;
  aoEncerrar: () => void;
  aoNovaTriagem: () => void;
}

/** Etapa 6: cenário escolhido à mão na revisão, em tela inteira na cor (guia, seções 7 e 8). */
export function Resultado({ cenario, aoEncerrar, aoNovaTriagem }: Props) {
  const [preparando, setPreparando] = useState(() => !movimentoReduzido());
  const { rotulo, titulo } = cenarios[cenario];
  const cheio = cenario === 'vermelho';

  return (
    <>
      <Moldura
        className={`resultado resultado-${cenario}`}
        numero={NUMERO.resultado}
        rotulo={`Cenário demonstrativo · ${rotulo.charAt(0)}${rotulo.slice(1).toLowerCase()}`}
        titulo={titulo}
        rodape={
          <>
            <Botao variante="secundario" onClick={aoEncerrar}>
              Encerrar
            </Botao>
            <Botao
              variante={cheio ? 'secundario' : 'escuro'}
              className="nova"
              onClick={aoNovaTriagem}
            >
              Iniciar nova triagem
            </Botao>
          </>
        }
      >
        <p className="orientacao">{ORIENTACAO[cenario]}</p>
        {cenario !== 'verde' && (
          <a className={cheio ? 'ligar ligar-cheio' : 'ligar'} href="tel:192">
            {cheio ? 'Ligar para o SAMU' : 'Emergência: SAMU'} <span className="mono">192</span>
          </a>
        )}
        <div className="aviso">
          <p className="aviso-rotulo">Não é diagnóstico</p>
          <p>{AVISO_DIAGNOSTICO}</p>
        </div>
        <div className="aviso">
          <p className="aviso-rotulo">Cenário demonstrativo</p>
          <p>{AVISO_CENARIO}</p>
        </div>
        <p className="apagadas">Suas respostas já foram apagadas.</p>
      </Moldura>
      {preparando && <Preparo cenario={cenario} aoTerminar={() => setPreparando(false)} />}
    </>
  );
}

/**
 * "Preparando o cenário" (guia, seção 8): o coração enche de ultramar, vira a cor do cenário,
 * a cor toma o papel e a folha sobe rasgando. Só decoração: o resultado já está na tela por baixo.
 */
function Preparo({ cenario, aoTerminar }: { cenario: Cenario; aoTerminar: () => void }) {
  return (
    <div
      className={`preparo resultado-${cenario}`}
      aria-hidden="true"
      onAnimationEnd={(e) => e.animationName === 'preparo-sobe' && aoTerminar()}
    >
      <div className="preparo-folha">
        <div className="cabecalho">
          <span className="marca">
            <span className="marca-simbolo" />
            Meu coração é tecnológico
          </span>
          <span className="mono">05/06</span>
        </div>
        <div className="corpo">
          <p className="preparo-titulo">Preparando o cenário</p>
          <p className="apoio">Cenário escolhido na revisão.</p>
          <div className="preparo-coracao">
            <div className="preparo-nivel">
              <div className="preparo-agua" />
            </div>
            <div className="preparo-mancha" />
          </div>
        </div>
      </div>
      <img className="preparo-rasgo" src={BORDAS[cenario]} alt="" />
    </div>
  );
}
