import { ICONS } from '../icons.js';
import { createTextlink } from '../textlink/textlink.js';

const GLYPH = { Info: 'support/info', Error: 'support/error', 'Error list': 'support/error', Warning: 'support/warning', Success: 'checks/check-circle' };

/**
 * Aviso en línea Lowi.
 * @param {{state?:'Info'|'Error'|'Warning'|'Success'|'Error list', title?:string, text?:string, items?:string[], showIcon?:boolean, showClose?:boolean, showLink?:boolean, linkText?:string}} p
 * Error list: usa `items` (lista de errores) en lugar de `text`.
 */
export function createNotification({ state = 'Info', title = 'Título del aviso', text = 'Texto del aviso con la información necesaria.', items = [], showIcon = true, showClose = true, showLink = true, linkText = 'Ver más' } = {}) {
  const kind = state === 'Error list' ? 'error' : state.toLowerCase();
  const el = document.createElement('div');
  el.className = `lowi-notification lowi-notification--${kind}`;
  // Los errores se anuncian al momento; el resto, sin interrumpir.
  el.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  const body = state === 'Error list' && items.length
    ? `<div class="lowi-notification__text"><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`
    : `<p class="lowi-notification__text">${text}</p>`;
  el.innerHTML = `<span class="lowi-notification__bar" aria-hidden="true"></span>
    <div class="lowi-notification__content">
      ${showIcon ? `<span class="lowi-icon">${ICONS[GLYPH[state]]}</span>` : ''}
      <div class="lowi-notification__body">${title ? `<p class="lowi-notification__title">${title}</p>` : ''}${body}</div>
      ${showClose ? `<button type="button" class="lowi-notification__close" aria-label="Cerrar aviso"><span class="lowi-icon">${ICONS['actions/close']}</span></button>` : ''}
    </div>`;
  if (showLink) el.querySelector('.lowi-notification__body').append(createTextlink({ text: linkText }));
  el.querySelector('.lowi-notification__close')?.addEventListener('click', () => el.remove());
  return el;
}
