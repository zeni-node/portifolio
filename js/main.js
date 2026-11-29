// =========================================================
// Portfólio — ponto de entrada do JavaScript
// Cada funcionalidade vive em js/modules/. Para desligar uma,
// basta comentar a linha correspondente abaixo.
// =========================================================
import { initYear } from './modules/year.js';
import { initCursor } from './modules/cursor.js';
import { initMagnetic } from './modules/magnetic.js';
import { initProjectFilter } from './modules/project-filter.js';
import { initContactForm } from './modules/contact-form.js';

initYear();
initCursor();
initMagnetic();
initProjectFilter();
initContactForm();
