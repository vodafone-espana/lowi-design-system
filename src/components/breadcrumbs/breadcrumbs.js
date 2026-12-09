import { icon } from '../icons.js';

/**
 * Breadcrumbs Lowi.
 * @param {{items?:{text:string, href?:string}[], style?:'Light'|'Dark', mobile?:boolean}} p
 *   items: de la home a la página actual; la última es la página actual (sin enlace).
 *   Con más de 6 niveles se muestran el primero, «…» y los 5 últimos; «…» despliega la ruta completa.
 *   mobile: fuerza la vista de Tablet/Mobile (solo para documentar; en uso real la da el ancho de pantalla).
 */
export function createBreadcrumbs({ items = [{ text: 'Inicio', href: '#' }, { text: 'Fibra y móvil', href: '#' }, { text: 'Fibra 1 Gb + 2 líneas' }], style = 'Light', mobile = false } = {}) {
  const nav = document.createElement('nav');
  nav.className = ['lowi-breadcrumbs', style === 'Dark' && 'lowi-breadcrumbs--inverse', mobile && 'is-mobile'].filter(Boolean).join(' ');
  nav.setAttribute('aria-label', 'Estás en');
  const ol = document.createElement('ol');
  ol.className = 'lowi-breadcrumbs__list';
  nav.append(ol);

  const sep = `<span class="lowi-breadcrumbs__sep" aria-hidden="true">${icon('chevrons/right')}</span>`;
  const li = (item, i, last) => {
    const el = document.createElement('li');
    el.className = 'lowi-breadcrumbs__item';
    if (i === items.length - 2) el.classList.add('is-parent');
    el.innerHTML = (i > 0 ? sep : '') + (last
      ? `<span class="lowi-breadcrumbs__current" aria-current="page">${item.text}</span>`
      : `<span class="lowi-breadcrumbs__back" aria-hidden="true">${icon('chevrons/left')}</span><a class="lowi-breadcrumbs__link" href="${item.href || '#'}">${item.text}</a>`);
    return el;
  };
  const draw = (all) => {
    ol.innerHTML = '';
    const collapse = !all && items.length > 6;
    items.forEach((item, i) => {
      if (collapse && i > 0 && i < items.length - 5) {
        if (i === 1) {
          const more = document.createElement('li');
          more.className = 'lowi-breadcrumbs__item';
          more.innerHTML = `${sep}<button type="button" class="lowi-breadcrumbs__more" aria-label="Mostrar ${items.length - 6} niveles más">…</button>`;
          more.querySelector('button').addEventListener('click', () => { draw(true); ol.querySelectorAll('a')[1]?.focus(); });
          ol.append(more);
        }
        return;
      }
      ol.append(li(item, i, i === items.length - 1));
    });
  };
  draw(false);
  return nav;
}
