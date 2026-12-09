import { icon } from '../icons.js';
/**
 * Enlace de texto Lowi.
 * @param {{text?:string, href?:string, size?:'Md'|'Lg', style?:'Light'|'Dark', showIcon?:boolean, iconPosition?:'Right'|'Left', icon?:string, state?:'Default'|'Hover'|'Focus'|'Disabled'}} p
 *   icon: glifo de Lowi · Icons (por defecto chevrons/right)
 */
export function createTextlink({ text = 'Ver más', href = '#', size = 'Md', style = 'Light', showIcon = true, iconPosition = 'Right', icon: glyph = 'chevrons/right', state = 'Default' } = {}) {
  const a = document.createElement('a');
  a.href = href;
  a.className = ['lowi-textlink', size === 'Lg' && 'lowi-textlink--lg', style === 'Dark' && 'lowi-textlink--inverse',
    iconPosition === 'Left' && 'lowi-textlink--icon-left', state === 'Hover' && 'is-hover', state === 'Focus' && 'is-focus'].filter(Boolean).join(' ');
  a.innerHTML = `<span>${text}</span>${showIcon ? icon(glyph) : ''}`;
  if (state === 'Disabled') { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); }
  return a;
}
