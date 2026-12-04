import { icon } from '../icons.js';
/**
 * Enlace de texto Lowi.
 * @param {{text?:string, href?:string, size?:'Md'|'Lg', style?:'Light'|'Dark', showIcon?:boolean, iconPosition?:'Right'|'Left', state?:'Default'|'Hover'|'Focus'|'Disabled'}} p
 */
export function createTextlink({ text = 'Ver más', href = '#', size = 'Md', style = 'Light', showIcon = true, iconPosition = 'Right', state = 'Default' } = {}) {
  const a = document.createElement('a');
  a.href = href;
  a.className = ['lowi-textlink', size === 'Lg' && 'lowi-textlink--lg', style === 'Dark' && 'lowi-textlink--inverse',
    iconPosition === 'Left' && 'lowi-textlink--icon-left', state === 'Hover' && 'is-hover', state === 'Focus' && 'is-focus'].filter(Boolean).join(' ');
  a.innerHTML = `<span>${text}</span>${showIcon ? icon('chevrons/right') : ''}`;
  if (state === 'Disabled') { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); }
  return a;
}
