// =========================================================
// Regra: ao carregar/recarregar, o site SEMPRE abre no topo.
// - desliga a restauração automática de rolagem do navegador
// - remove o #âncora da URL (ex.: #sobre) para não pular de seção
// - volta ao topo também ao voltar pelo histórico (bfcache)
// =========================================================
export function initScrollTop() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  if (location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }

  // 'instant' ignora o scroll-behavior: smooth do CSS
  const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  toTop();
  window.addEventListener('load', toTop);
  window.addEventListener('pageshow', (e) => { if (e.persisted) toTop(); });
}
