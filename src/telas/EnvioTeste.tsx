import { useEffect, useRef, useState } from 'react';
import { enviarTriagem } from '../api';
import { Botao } from '../componentes/Botao';
import { MensagemErro } from '../componentes/MensagemErro';
import { MODO_TESTE } from '../config';
import type { Respostas, ResultadoTriagem } from '../tipos';

interface Props {
  respostas: Respostas;
  aoResultado: (resultado: ResultadoTriagem) => void;
}

/** Ação explícita da equipe: nunca envia respostas na demonstração. */
export function EnvioTeste({ respostas, aoResultado }: Props) {
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState<string>();
  const emEnvio = useRef(false);
  const ativo = useRef(true);
  useEffect(() => {
    ativo.current = true;
    return () => {
      ativo.current = false;
    };
  }, []);

  async function enviar() {
    if (!MODO_TESTE || emEnvio.current) return;
    emEnvio.current = true;
    setEnviando(true);
    setMensagem(undefined);
    const retorno = await enviarTriagem(respostas);
    // Cancelar, editar ou sair da revisão invalida este envio. Não restaura dados apagados.
    if (!ativo.current) return;
    emEnvio.current = false;
    setEnviando(false);
    if (retorno.ok) aoResultado(retorno.resultado);
    else setMensagem(retorno.mensagem);
  }

  if (!MODO_TESTE) return null;
  return (
    <section className="revisao-bloco" aria-label="Teste da equipe">
      <p id="aviso-envio-teste" className="apoio">
        Use apenas respostas fictícias
      </p>
      <Botao
        className="envio-teste"
        disabled={enviando}
        aria-busy={enviando}
        aria-describedby="aviso-envio-teste"
        onClick={enviar}
      >
        {enviando ? 'Enviando...' : 'Enviar para a API (teste da equipe)'}
      </Botao>
      <div role="status" aria-live="polite">
        {enviando && <p className="apoio">Enviando...</p>}
      </div>
      {mensagem && (
        <div role="alert">
          <MensagemErro id="erro-envio-teste">{mensagem}</MensagemErro>
        </div>
      )}
    </section>
  );
}
