/** Depois de um Continuar com erro, leva o foco ao primeiro campo com erro (o leitor de tela lê a mensagem). */
export function focarPrimeiroErro() {
  requestAnimationFrame(() => document.querySelector<HTMLElement>('.com-erro input')?.focus());
}
