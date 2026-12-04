/**
 * Interruptor Lowi.
 * @param {{label?:string, checked?:boolean, disabled?:boolean}} p  label: nombre accesible (lo lee el lector de pantalla)
 */
export function createToggle({ label = 'Recibir notificaciones', checked = false, disabled = false } = {}) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lowi-toggle';
  btn.setAttribute('role', 'switch');
  btn.setAttribute('aria-checked', String(checked));
  btn.setAttribute('aria-label', label);
  btn.disabled = disabled;
  btn.addEventListener('click', () => btn.setAttribute('aria-checked', String(btn.getAttribute('aria-checked') !== 'true')));
  return btn;
}
