// =========================================================
// Formulário de contato
// Envia as mensagens pelo FormSubmit (formsubmit.co) para o
// e-mail que está no data-endpoint do <form> no index.html.
// Sem data-endpoint: só mostra a confirmação (modo demonstração).
// =========================================================

const MSG_OK = 'Mensagem enviada! Obrigado pelo contato.';
const MSG_ERROR = 'Não foi possível enviar. Tente pelo e-mail ao lado.';
const LABEL_SENDING = 'Enviando…';
const DEFAULT_SUBJECT = 'Nova mensagem pelo portfólio';

export function initContactForm(selector = '#contact-form') {
  const form = document.querySelector(selector);
  if (!form) return;

  const status = form.querySelector('.form-status');
  const statusText = form.querySelector('.form-status-text');
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.textContent;

  const showStatus = (msg, isError = false) => {
    statusText.textContent = msg;
    status.classList.toggle('is-error', isError);
    status.hidden = false;

    // reinicia a animação do ícone de check
    const svg = status.querySelector('.ok');
    svg.style.display = isError ? 'none' : '';
    svg.style.animation = 'none';
    void svg.offsetWidth;
    svg.style.animation = '';
  };

  const setSending = (sending) => {
    button.disabled = sending;
    button.textContent = sending ? LABEL_SENDING : buttonLabel;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const endpoint = form.dataset.endpoint;

    if (!endpoint) {
      form.reset();
      showStatus(MSG_OK);
      return;
    }

    // O assunto digitado pelo visitante vira o assunto do e-mail
    const data = new FormData(form);
    const assunto = String(data.get('assunto') || '').trim();
    data.set('_subject', assunto ? `Portfólio: ${assunto}` : DEFAULT_SUBJECT);

    setSending(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const json = await res.json().catch(() => ({}));

      // O FormSubmit responde { success: "true" | "false", message: "..." }
      const failed = !res.ok || String(json.success) === 'false';
      if (failed) throw new Error(json.message || `HTTP ${res.status}`);

      form.reset();
      showStatus(MSG_OK);
    } catch (err) {
      console.error('[contato] falha no envio:', err.message);
      showStatus(MSG_ERROR, true);
    } finally {
      setSending(false);
    }
  });
}
