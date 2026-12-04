/**
 * Crea un botón Lowi.
 * @param {object} p
 * @param {string} [p.label]                       Texto del botón
 * @param {'Primary'|'Secondary'|'Tertiary'|'Assisted'} [p.appearance]
 * @param {'Light'|'Dark'} [p.style]               Dark = sobre fondo negro
 * @param {'Default'|'Hover'|'Active'|'Disabled'} [p.state]  Solo para mostrar estados en Storybook
 */
export function createButton({ label = 'Contratar', appearance = 'Primary', style = 'Light', state = 'Default' } = {}) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = label;
  btn.className = ['lowi-button', `lowi-button--${appearance.toLowerCase()}`, style === 'Dark' && 'lowi-button--inverse', state === 'Hover' && 'is-hover', state === 'Active' && 'is-active']
    .filter(Boolean).join(' ');
  if (state === 'Disabled') btn.disabled = true;
  return btn;
}
