// =========================================================
// Painel que inclina para o lado do mouse, como se estivesse
// sendo pressionado. Use o atributo data-tilt num wrapper:
// o mouse é lido no wrapper e o 1º filho é que inclina
// (assim a área de leitura não muda enquanto gira).
// =========================================================
import { allowPointerEffects } from '../utils/media.js';

const MAX_DEG = 9;     // inclinação máxima nas bordas
const PRESS = 0.975;   // leve "afundada" ao passar o mouse

export function initTilt(selector = '[data-tilt]') {
  if (!allowPointerEffects) return;

  document.querySelectorAll(selector).forEach((wrap) => {
    const el = wrap.firstElementChild;
    if (!el) return;

    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      // -1 (esquerda/topo) até 1 (direita/base)
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      // o lado onde o mouse está "afunda" (vai para longe da tela)
      el.style.transform =
        `perspective(900px) rotateX(${(-y * MAX_DEG).toFixed(2)}deg) ` +
        `rotateY(${(x * MAX_DEG).toFixed(2)}deg) scale(${PRESS})`;
    });

    wrap.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}
