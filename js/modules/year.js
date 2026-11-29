// =========================================================
// Ano atual no rodapé
// =========================================================

export function initYear(selector = '#year') {
  const el = document.querySelector(selector);
  if (el) el.textContent = new Date().getFullYear();
}
