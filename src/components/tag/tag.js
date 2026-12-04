import { icon } from '../icons.js';
export const TAG_COLORS = ['Yellow', 'Light Green', 'Light Blue', 'White', 'Red', 'Dark Blue', 'Green', 'Purple', 'Black'];
/**
 * Etiqueta Lowi.
 * @param {{text?:string, color?:string, size?:'Big'|'Small', showIcon?:boolean}} p
 */
export function createTag({ text = 'El texto va aquí', color = 'Yellow', size = 'Big', showIcon = true } = {}) {
  const el = document.createElement('span');
  el.className = ['lowi-tag', `lowi-tag--${color.toLowerCase().replace(/\s+/g, '-')}`, size === 'Small' && 'lowi-tag--small'].filter(Boolean).join(' ');
  el.innerHTML = `${showIcon ? icon('checks/check') : ''}<span>${text}</span>`;
  return el;
}
