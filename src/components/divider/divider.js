export const DIVIDER_COLORS = { Light: ['Subtle', 'Default', 'Strong'], Dark: ['Default', 'Strong'] };

/**
 * Línea divisoria Lowi.
 * @param {{orientation?:'Horizontal'|'Vertical', style?:'Light'|'Dark', color?:'Subtle'|'Default'|'Strong'}} p
 *   color: Subtle = filas de listas o tablas · Default = separación estándar · Strong = separación marcada.
 *   En Dark no hay Subtle: se usa Default.
 */
export function createDivider({ orientation = 'Horizontal', style = 'Light', color = 'Strong' } = {}) {
  const c = style === 'Dark' && color === 'Subtle' ? 'Default' : color;
  const el = document.createElement(orientation === 'Vertical' ? 'div' : 'hr');
  el.className = ['lowi-divider', `lowi-divider--${orientation.toLowerCase()}`, c !== 'Strong' && `lowi-divider--${c.toLowerCase()}`, style === 'Dark' && 'lowi-divider--inverse'].filter(Boolean).join(' ');
  if (orientation === 'Vertical') { el.setAttribute('role', 'separator'); el.setAttribute('aria-orientation', 'vertical'); }
  return el;
}
