// =========================================================
// Janela de código que "se digita" sozinha e depois roda
// no terminal. Use o atributo data-typewriter no card.
// O HTML já traz o resultado final (funciona sem JS e com
// "reduzir movimento"); aqui ele é apagado e redigitado.
// Estilo em css/sections/about.css
// =========================================================
import { reduceMotion } from '../utils/media.js';

const CODE_SPEED = 22;   // ms por caractere (código)
const CMD_SPEED = 55;    // ms por caractere (comando no terminal)
const LINE_PAUSE = 160;  // pausa extra ao quebrar linha

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Converte o conteúdo do <pre> em segmentos { text, cls } */
function snapshot(el) {
  return [...el.childNodes].map((n) => ({
    text: n.textContent,
    cls: n.nodeType === Node.ELEMENT_NODE ? n.className : '',
  }));
}

function span(cls, text = '') {
  const s = document.createElement('span');
  s.className = cls;
  s.textContent = text;
  return s;
}

/** Digita os segmentos antes do caret, caractere por caractere */
async function type(caret, segments, speed) {
  for (const { text, cls } of segments) {
    const node = cls ? span(cls) : document.createTextNode('');
    caret.before(node);
    for (const ch of text) {
      node.textContent += ch;
      await sleep(ch === '\n' ? LINE_PAUSE : speed * (0.5 + Math.random()));
    }
  }
}

async function run(code, out, segments, cmd, result) {
  const caret = span('caret');

  // 1) escreve o código
  code.append(caret);
  await sleep(500);
  await type(caret, segments, CODE_SPEED);
  await sleep(700);

  // 2) vai pro terminal e digita o comando
  out.append(span('prompt', '$'), ' ', caret);
  await sleep(400);
  await type(caret, [{ text: cmd, cls: '' }], CMD_SPEED);

  // 3) "enter" → imprime a saída e volta pro prompt
  await sleep(500);
  caret.before('\n');
  await sleep(250);
  caret.before(span('console-result', result), '\n', span('prompt', '$'), ' ');
}

export function initTypewriter(selector = '[data-typewriter]') {
  const card = document.querySelector(selector);
  if (!card || reduceMotion || !('IntersectionObserver' in window)) return;

  const code = card.querySelector('.code');
  const out = card.querySelector('.console-out');
  if (!code || !out) return;

  // espera as fontes para medir a altura final corretamente
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    const segments = snapshot(code);
    const cmd = out.querySelector('[data-cmd]')?.textContent ?? '';
    const result = out.querySelector('[data-output]')?.textContent ?? '';

    // trava a altura final para o layout não "pular" enquanto digita
    code.style.minHeight = `${code.offsetHeight}px`;
    out.style.minHeight = `${out.offsetHeight}px`;
    code.textContent = '';
    out.textContent = '';

    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      run(code, out, segments, cmd, result);
    }, { threshold: 0.5 });
    io.observe(card);
  });
}
