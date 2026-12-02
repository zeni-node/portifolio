// =========================================================
// Portfólio — ponto de entrada do JavaScript
// Cada funcionalidade vive em js/modules/. Para desligar uma,
// basta comentar a linha correspondente abaixo.
// =========================================================
import { initScrollTop } from './modules/scroll-top.js';
import { initYear } from './modules/year.js';
import { initMagnetic } from './modules/magnetic.js';
import { initTilt } from './modules/tilt.js';
import { initTypewriter } from './modules/typewriter.js';
import { initProjectFilter } from './modules/project-filter.js';
import { initContactForm } from './modules/contact-form.js';

initScrollTop();
initYear();
initMagnetic();
initTilt();
initTypewriter();
initProjectFilter();
initContactForm();
