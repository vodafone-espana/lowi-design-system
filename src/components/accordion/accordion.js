import { icon } from '../icons.js';
import { createTextlink } from '../textlink/textlink.js';
let n = 0;

/**
 * Acordeón Lowi (patrón de WAI-ARIA: botón con aria-expanded que muestra u oculta una región).
 * @param {object} p
 * @param {'Item'|'Single'|'Box'|'Card'} [p.type]  Item = Accordion list item
 * @param {string} [p.title]
 * @param {string} [p.subtitle]       Solo Card (dirección)
 * @param {string|Node} [p.content]   Contenido al abrir
 * @param {boolean} [p.expanded]
 * @param {'Light'|'Dark'} [p.style]  Solo Item
 * @param {number} [p.level]          Nivel del encabezado (h2–h6) que envuelve el botón
 */
export function createAccordion({ type = 'Item', title = 'Pregunta frecuente', subtitle = '', content = 'Respuesta de ejemplo.', expanded = false, style = 'Light', level = 3 } = {}) {
  const id = `lowi-ac-${++n}`;
  const el = document.createElement('div');
  el.className = ['lowi-accordion', `lowi-accordion--${type.toLowerCase()}`, type === 'Item' && style === 'Dark' && 'lowi-accordion--inverse'].filter(Boolean).join(' ');
  el.innerHTML = `<h${level} class="lowi-accordion__heading">
      <button type="button" class="lowi-accordion__trigger" id="${id}-btn" aria-expanded="${expanded}" aria-controls="${id}-panel">
        <span class="lowi-accordion__title">${title}${subtitle ? `<span class="lowi-accordion__subtitle">${subtitle}</span>` : ''}</span>
        ${icon('chevrons/down', 'lowi-icon lowi-accordion__chevron')}
      </button>
    </h${level}>
    <div class="lowi-accordion__panel" id="${id}-panel" role="region" aria-labelledby="${id}-btn" ${expanded ? '' : 'hidden'}></div>`;
  const panel = el.querySelector('.lowi-accordion__panel');
  if (typeof content === 'string') panel.innerHTML = `<p>${content}</p>`; else panel.append(content);
  const btn = el.querySelector('button');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  });
  return el;
}

/** Accordion list: caja con varios acordeones (preguntas frecuentes). */
export function createAccordionList({ items = [], style = 'Light', level = 3 } = {}) {
  const el = document.createElement('div');
  el.className = ['lowi-accordion-list', style === 'Dark' && 'lowi-accordion-list--inverse'].filter(Boolean).join(' ');
  for (const it of items) el.append(createAccordion({ ...it, type: 'Item', style, level }));
  return el;
}

/**
 * Accordion card: tienda o punto de atención.
 * @param {{name?:string, address?:string, email?:string, phone?:string, hours?:{label:string, value:string[]}[], mapHref?:string, expanded?:boolean, level?:number}} p
 */
export function createAccordionCard({ name = 'Nombre de la tienda', address = 'Calle de ejemplo, 1 · 28000 Madrid', email = 'tienda@ejemplo.com', phone = '900 000 000', hours = [{ label: 'Lunes a viernes:', value: ['10:00 - 14:00', '16:30 - 20:00'] }, { label: 'Sábados:', value: ['10:30 - 14:00'] }, { label: 'Domingos y festivos:', value: ['Cerrado'] }], mapHref = '#', expanded = false, level = 3 } = {}) {
  const body = document.createElement('div');
  body.style.display = 'contents';
  body.innerHTML = `<p>E-mail: <a class="lowi-textlink" href="mailto:${email}">${email}</a></p>
    <p>Teléfono: <a class="lowi-textlink" href="tel:${phone.replace(/\s/g, '')}">${phone}</a></p>
    <p class="lowi-accordion__hours-title">Horario de la tienda</p>
    <dl class="lowi-accordion__hours">${hours.map((h) => `<dt>${h.label}</dt><dd>${h.value.join('<br>')}</dd>`).join('')}</dl>`;
  const p = document.createElement('p');
  p.append(createTextlink({ text: 'Ver en el mapa', href: mapHref, icon: 'info/location' }));
  body.append(p);
  return createAccordion({ type: 'Card', title: name, subtitle: address, content: body, expanded, level });
}

/** Accordion card list: listado de tiendas. */
export function createAccordionCardList({ stores = [], level = 3 } = {}) {
  const el = document.createElement('div');
  el.className = 'lowi-accordion-card-list';
  stores.forEach((s) => el.append(createAccordionCard({ ...s, level })));
  return el;
}
