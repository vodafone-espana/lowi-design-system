import { icon } from '../icons.js';
let n = 0;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/**
 * Text area Lowi: campo de texto de varias líneas.
 * @param {object} p
 * @param {string} [p.label]        Etiqueta visible
 * @param {string} [p.value]
 * @param {string} [p.placeholder]
 * @param {boolean} [p.required]    Show Required: muestra «Obligatorio» junto a la etiqueta y marca el campo como requerido
 * @param {string} [p.supportText]  Texto de ayuda (se muestra en Default/Hover/Focus/Active/Filled)
 * @param {string} [p.errorText]
 * @param {string} [p.successText]
 * @param {number} [p.maxLength]
 * @param {'Default'|'Hover'|'Focus'|'Active'|'Filled'|'Success'|'Error'} [p.state]
 */
export function createTextarea({ label = 'Comentarios', value = '', placeholder = 'Escribe aquí', required = false, supportText = '', errorText = 'Revisa este campo', successText = 'Recibido', maxLength, state = 'Default' } = {}) {
  const id = `lowi-ta-${++n}`;
  const el = document.createElement('div');
  el.className = `lowi-textarea is-${state.toLowerCase()}`;
  const isError = state === 'Error';
  const isSuccess = state === 'Success';
  const msg = isError ? errorText : isSuccess ? successText : supportText;
  const glyph = isError ? 'support/error' : isSuccess ? 'checks/check-circle' : 'support/info';
  el.innerHTML = `<div class="lowi-textarea__head">
      <label class="lowi-textarea__label" for="${id}">${label}</label>
      ${required ? '<span class="lowi-textarea__required" aria-hidden="true">Obligatorio</span>' : ''}
    </div>
    <textarea class="lowi-textarea__control" id="${id}" placeholder="${placeholder}" ${required ? 'required aria-required="true"' : ''}
      ${maxLength ? `maxlength="${maxLength}"` : ''} ${isError ? 'aria-invalid="true"' : ''} ${msg ? `aria-describedby="${id}-msg"` : ''}>${esc(value)}</textarea>
    ${msg ? `<span class="lowi-textarea__support" id="${id}-msg">${icon(glyph)}<span>${msg}</span></span>` : ''}`;
  return el;
}
