import { icon } from '../icons.js';
let n = 0;
/**
 * Casilla Lowi.
 * @param {{label?:string, size?:'01'|'02', checked?:boolean, disabled?:boolean, error?:string}} p  error: texto del error (vacío = sin error)
 */
export function createCheckbox({ label = 'Acepto las condiciones', size = '01', checked = false, disabled = false, error = '' } = {}) {
  const id = `lowi-cb-${++n}`;
  const el = document.createElement('div');
  el.className = ['lowi-checkbox', size === '02' && 'lowi-checkbox--lg', error && 'is-error'].filter(Boolean).join(' ');
  el.innerHTML = `<label class="lowi-checkbox__row" for="${id}">
      <input class="lowi-checkbox__input" type="checkbox" id="${id}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''} ${error ? `aria-invalid="true" aria-describedby="${id}-err"` : ''}>
      ${icon('checkbox/default', 'lowi-icon lowi-checkbox__box')}
      <span class="lowi-checkbox__label">${label}</span>
    </label>${error ? `<span class="lowi-checkbox__error" id="${id}-err">${error}</span>` : ''}`;
  return el;
}
