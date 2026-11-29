// =========================================================
// Cursor personalizado
// Estilo em css/components/cursor.css
// =========================================================
import { allowPointerEffects } from '../utils/media.js';

const HOT_TARGETS = 'a, button, input, textarea';
const HALF_SIZE = 18; // metade da largura do .cursor (36px)

export function initCursor(selector = '.cursor') {
  const cursor = document.querySelector(selector);
  if (!cursor || !allowPointerEffects) return;

  document.addEventListener('mousemove', (e) => {
    const hot = e.target.closest?.(HOT_TARGETS);
    const scale = hot ? 1.9 : 1;
    cursor.style.opacity = '1';
    cursor.style.transform =
      `translate(${e.clientX - HALF_SIZE}px, ${e.clientY - HALF_SIZE}px) scale(${scale})`;
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
}
