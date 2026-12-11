import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import { Botao } from './Botao';
import { CampoNumero } from './CampoNumero';
import { MensagemErro } from './MensagemErro';
import { PerguntaOpcoes } from './PerguntaOpcoes';
import { soDigitos } from './soDigitos';

const html = (el: React.ReactElement) => renderToStaticMarkup(el);
const nada = () => {};

describe('Botao', () => {
  test('é button type="button" com a variante na classe', () => {
    const h = html(<Botao variante="secundario">Voltar</Botao>);
    expect(h).toBe('<button type="button" class="botao botao-secundario">Voltar</button>');
  });

  test('a variante padrão é a principal', () => {
    expect(html(<Botao>Continuar</Botao>)).toContain('class="botao botao-principal"');
  });
});

describe('MensagemErro', () => {
  test('texto com o id que o campo usa em aria-describedby', () => {
    expect(html(<MensagemErro id="idade-erro">Informe a sua idade.</MensagemErro>)).toBe(
      '<p id="idade-erro" class="erro">Informe a sua idade.</p>',
    );
  });
});

describe('PerguntaOpcoes', () => {
  const opcoes = [
    { valor: 'sim', rotulo: 'Sim' },
    { valor: 'nao', rotulo: 'Não' },
  ] as const;

  test('fieldset com legenda e um radio por opção, marcando o valor atual', () => {
    const h = html(
      <PerguntaOpcoes
        nome="faltaDeAr"
        pergunta="Você apresenta falta de ar?"
        opcoes={opcoes}
        valor="nao"
        aoMudar={nada}
      />,
    );
    expect(h).toContain('<fieldset class="pergunta">');
    expect(h).toContain('<legend class="pergunta-texto">Você apresenta falta de ar?</legend>');
    expect(h.match(/type="radio"/g)).toHaveLength(2);
    expect(h).toMatch(/checked="" value="nao"/);
    expect(h.match(/checked/g)).toHaveLength(1);
    expect(h).not.toContain('erro');
  });

  test('com erro: mensagem ligada por aria-describedby', () => {
    const h = html(
      <PerguntaOpcoes
        nome="faltaDeAr"
        pergunta="P"
        opcoes={opcoes}
        valor={undefined}
        aoMudar={nada}
        erro="Responda esta pergunta para continuar."
      />,
    );
    expect(h).toContain('<fieldset class="pergunta com-erro" aria-describedby="faltaDeAr-erro">');
    expect(h).toContain(
      '<p id="faltaDeAr-erro" class="erro">Responda esta pergunta para continuar.</p>',
    );
  });

  test('empilhar põe as opções em coluna', () => {
    expect(
      html(
        <PerguntaOpcoes
          nome="x"
          pergunta="P"
          opcoes={opcoes}
          valor={undefined}
          aoMudar={nada}
          empilhar
        />,
      ),
    ).toContain('class="opcoes opcoes-coluna"');
  });
});

describe('CampoNumero', () => {
  test('label ligado ao campo, teclado numérico e unidade', () => {
    const h = html(
      <CampoNumero
        id="idade"
        rotulo="Qual a sua idade?"
        valor={52}
        aoMudar={nada}
        unidade="anos"
      />,
    );
    expect(h).toContain('<label for="idade" class="pergunta-texto">Qual a sua idade?</label>');
    expect(h).toMatch(/<input id="idade" type="text" inputMode="numeric"[^>]* value="52"/);
    expect(h).toContain('autoComplete="off"');
    expect(h).toContain('anos');
    expect(h).not.toContain('aria-invalid');
  });

  test('com erro: aria-invalid e aria-describedby', () => {
    const h = html(
      <CampoNumero
        id="idade"
        rotulo="Idade"
        valor={undefined}
        aoMudar={nada}
        erro="Informe a sua idade."
      />,
    );
    expect(h).toContain('aria-invalid="true" aria-describedby="idade-erro"');
    expect(h).toContain('<p id="idade-erro" class="erro">Informe a sua idade.</p>');
  });

  test('soDigitos aceita só inteiros de até 3 dígitos', () => {
    expect(soDigitos('')).toBeUndefined();
    expect(soDigitos('abc')).toBeUndefined();
    expect(soDigitos('52')).toBe(52);
    expect(soDigitos('5,2')).toBe(52);
    expect(soDigitos('-17')).toBe(17);
    expect(soDigitos('1234')).toBe(123);
    expect(soDigitos('018')).toBe(18);
  });
});
