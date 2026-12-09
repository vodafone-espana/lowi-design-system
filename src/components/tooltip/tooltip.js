import { icon } from '../icons.js';
export const ARROWS = ['Left', 'Right', 'Up-left', 'Up-center', 'Up-right', 'Down-left', 'Down-center', 'Down-right'];
let n = 0;

/**
 * Tooltip Lowi (la caja). Para mostrarlo al pasar o enfocar un elemento, usa attachTooltip.
 * @param {{text?:string, style?:'Light'|'Dark', arrow?:string|null}} p
 *   style: Light = caja gris oscura, para fondos claros · Dark = caja blanca, para fondos oscuros
 */
export function createTooltip({ text = 'Precio final con IVA incluido', style = 'Light', arrow = 'Down-center' } = {}) {
  const el = document.createElement('div');
  el.className = ['lowi-tooltip', style === 'Dark' && 'lowi-tooltip--dark'].filter(Boolean).join(' ');
  el.setAttribute('role', 'tooltip');
  if (arrow) el.dataset.arrow = arrow.toLowerCase();
  el.textContent = text;
  return el;
}

/**
 * Envuelve un disparador y muestra el tooltip con hover y con foco de teclado.
 * Se cierra al salir, al perder el foco o con Escape. El disparador queda descrito por el tooltip (aria-describedby).
 * @param {HTMLElement} trigger
 * @param {{text?:string, style?:'Light'|'Dark', placement?:'top'|'bottom'}} p
 */
export function attachTooltip(trigger, { text, style = 'Light', placement = 'top' } = {}) {
  const anchor = document.createElement('span');
  anchor.className = 'lowi-tooltip-anchor';
  if (placement === 'bottom') anchor.dataset.placement = 'bottom';
  const tip = createTooltip({ text, style, arrow: placement === 'bottom' ? 'Up-center' : 'Down-center' });
  tip.id = `lowi-tt-${++n}`;
  tip.hidden = true;
  trigger.setAttribute('aria-describedby', tip.id);
  anchor.append(trigger, tip);
  const show = () => { tip.hidden = false; };
  const hide = () => { tip.hidden = true; };
  anchor.addEventListener('mouseenter', show);
  anchor.addEventListener('mouseleave', () => { if (document.activeElement !== trigger) hide(); });
  trigger.addEventListener('focus', show);
  trigger.addEventListener('blur', hide);
  anchor.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  return anchor;
}

/** Botón de información (icono) con tooltip: el caso más habitual. */
export function createInfoTooltip({ text = 'Precio final con IVA incluido', label = 'Más información', style = 'Light', placement = 'top' } = {}) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lowi-tooltip-trigger';
  btn.innerHTML = `${icon('support/info')}<span class="lowi-visually-hidden">${label}</span>`;
  return attachTooltip(btn, { text, style, placement });
}
