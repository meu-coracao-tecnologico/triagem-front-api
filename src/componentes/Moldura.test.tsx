import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import { Moldura } from './Moldura';

describe('Moldura', () => {
  const h = renderToStaticMarkup(
    <Moldura
      numero={3}
      titulo="Como você está agora"
      apoio="Uma pergunta por vez."
      rodape={<button>Continuar</button>}
    >
      <p>corpo</p>
    </Moldura>,
  );

  test('cabeçalho com a marca e a etapa em mono', () => {
    expect(h).toContain('Meu coração é tecnológico');
    expect(h).toContain('<span class="mono" aria-label="Etapa 3 de 6">03/06</span>');
  });

  test('progresso: 2 feitas, 1 atual, 3 a fazer', () => {
    expect(h.match(/class="feito"/g)).toHaveLength(2);
    expect(h.match(/class="atual"/g)).toHaveLength(1);
    expect(h.match(/<i><\/i>/g)).toHaveLength(3);
  });

  test('título focável pelo código (para leitor de tela) e rodapé', () => {
    expect(h).toContain('<h1 tabindex="-1">Como você está agora</h1>');
    expect(h).toContain('<p class="apoio">Uma pergunta por vez.</p>');
    expect(h).toContain('<footer class="rodape"><button>Continuar</button></footer>');
  });

  test('cancelar só aparece quando a tela pede', () => {
    expect(h).not.toContain('Cancelar');
    const c = renderToStaticMarkup(
      <Moldura numero={2} titulo="T" rodape={null} aoCancelar={() => {}} />,
    );
    expect(c).toContain(
      '<button type="button" class="cancelar">Cancelar e apagar as respostas</button>',
    );
  });
});
