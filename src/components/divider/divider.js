/** Línea divisoria Lowi. @param {{orientation?:'Horizontal'|'Vertical', style?:'Light'|'Dark'}} p */
export function createDivider({ orientation = 'Horizontal', style = 'Light' } = {}) {
  const el = document.createElement(orientation === 'Vertical' ? 'div' : 'hr');
  el.className = ['lowi-divider', `lowi-divider--${orientation.toLowerCase()}`, style === 'Dark' && 'lowi-divider--inverse'].filter(Boolean).join(' ');
  if (orientation === 'Vertical') { el.setAttribute('role', 'separator'); el.setAttribute('aria-orientation', 'vertical'); }
  return el;
}
