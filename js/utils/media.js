// =========================================================
// Preferências do dispositivo/usuário
// =========================================================

/** true se o usuário pediu "reduzir movimento" no sistema */
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** true se o dispositivo tem mouse (não é só toque) */
export const canHover = window.matchMedia('(hover: hover)').matches;

/** true quando faz sentido ligar efeitos que seguem o mouse */
export const allowPointerEffects = canHover && !reduceMotion;
