import { ICONS } from '../icons.js';
let n = 0;
/**
 * Campo de texto Lowi.
 * @param {object} p
 * @param {string} [p.label]        Etiqueta visible (obligatoria: el placeholder no es la etiqueta)
 * @param {string} [p.value]        Texto escrito
 * @param {string} [p.placeholder]
 * @param {string} [p.prefix]       Prefijo (+34 en teléfono, 8934 en ICC)
 * @param {string} [p.supportText]  Texto de ayuda
 * @param {string} [p.errorText]    Mensaje de error
 * @param {'Default'|'Hover'|'Focus'|'Active'|'Filled'|'Error'|'Success'|'Disabled'} [p.state]
 * @param {'Light'|'Dark'} [p.style]
 * @param {string} [p.type]         Tipo de input (text, tel, email, password…)
 */
export function createInput({ label = 'Nombre y apellidos', value = '', placeholder = 'Escribe aquí', prefix = '', supportText = '', errorText = 'Revisa este dato', state = 'Default', style = 'Light', type = 'text' } = {}) {
  const id = `lowi-in-${++n}`;
  const el = document.createElement('div');
  const isError = state === 'Error';
  el.className = ['lowi-input', style === 'Dark' && 'lowi-input--inverse', `is-${state.toLowerCase()}`].filter(Boolean).join(' ');
  const describedBy = [supportText && `${id}-help`, isError && `${id}-err`].filter(Boolean).join(' ');
  const status = isError ? ICONS['support/error'] : state === 'Success' ? ICONS['checks/check'] : state === 'Active' ? ICONS['actions/close'] : '';
  el.innerHTML = `<label class="lowi-input__label" for="${id}">${label}</label>
    <div class="lowi-input__field">
      ${prefix ? `<span class="lowi-input__prefix">${prefix}</span>` : ''}
      <input class="lowi-input__control" id="${id}" type="${type}" placeholder="${placeholder}" value="${value}"
        ${state === 'Disabled' ? 'disabled' : ''} ${isError ? 'aria-invalid="true"' : ''} ${describedBy ? `aria-describedby="${describedBy}"` : ''}>
      ${status ? `<span class="lowi-icon lowi-input__status" aria-hidden="true">${status}</span>` : ''}
    </div>
    ${supportText && !isError ? `<span class="lowi-input__support" id="${id}-help">${supportText}</span>` : ''}
    ${isError ? `<span class="lowi-input__error" id="${id}-err">${errorText}</span>` : ''}`;
  return el;
}
