// =========================================================
// Botões magnéticos: o elemento segue levemente o mouse
// Use a classe .mag em qualquer link/botão
// =========================================================
import { allowPointerEffects } from '../utils/media.js';

const STRENGTH_X = 0.3;
const STRENGTH_Y = 0.4;

export function initMagnetic(selector = '.mag') {
  if (!allowPointerEffects) return;

  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * STRENGTH_X;
      const y = (e.clientY - r.top - r.height / 2) * STRENGTH_Y;
      el.style.translate = `${x}px ${y}px`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.translate = '0 0';
    });
  });
}
