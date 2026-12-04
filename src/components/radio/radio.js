import { ICONS } from '../icons.js';
let n = 0;
/**
 * Botón de opción Lowi.
 * @param {{label?:string, name?:string, checked?:boolean, disabled?:boolean, box?:boolean, error?:string}} p
 */
export function createRadio({ label = 'Opción', name = 'lowi-radio', checked = false, disabled = false, box = false, error = '' } = {}) {
  const id = `lowi-rb-${++n}`;
  const el = document.createElement('div');
  el.className = ['lowi-radio', box && 'lowi-radio--box', error && 'is-error'].filter(Boolean).join(' ');
  el.innerHTML = `<label class="lowi-radio__row" for="${id}">
      <input class="lowi-radio__input" type="radio" id="${id}" name="${name}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''} ${error ? `aria-invalid="true" aria-describedby="${id}-err"` : ''}>
      <span class="lowi-icon lowi-radio__dot"><span class="is-off">${ICONS['radio-button/default']}</span><span class="is-on">${ICONS['radio-button/active']}</span></span>
      <span class="lowi-radio__label">${label}</span>
    </label>${error ? `<span class="lowi-radio__error" id="${id}-err">${error}</span>` : ''}`;
  return el;
}
