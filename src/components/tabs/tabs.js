let n = 0;

/**
 * Tabs Lowi (patrón de pestañas accesible).
 * @param {object} p
 * @param {string[]} [p.items]      Textos de las pestañas
 * @param {number|null} [p.selected] Índice de la pestaña seleccionada (Tabs Secondary admite null = ninguna, Selection=None)
 * @param {'Main'|'Secondary'} [p.type]
 * @param {'Light'|'Dark'} [p.style] Solo Tabs Secondary
 * @param {string} [p.label]        Nombre del grupo para lectores de pantalla
 * @param {(string|Node)[]} [p.panels] Contenido de cada pestaña (opcional)
 * @param {number} [p.hover]        Índice que se pinta en hover (solo para documentar)
 * @param {(i:number)=>void} [p.onChange]
 *
 * Teclado: ← → cambian de pestaña, Inicio/Fin van a la primera/última; Tab entra y sale del grupo.
 */
export function createTabs({ items = ['Fibra', 'Móvil', 'Fibra + móvil'], selected = 0, type = 'Main', style = 'Light', label = 'Tipo de tarifa', panels, hover, onChange } = {}) {
  const id = `lowi-tabs-${++n}`;
  const root = document.createElement('div');
  root.className = ['lowi-tabs', `lowi-tabs--${type.toLowerCase()}`, type === 'Secondary' && style === 'Dark' && 'lowi-tabs--inverse'].filter(Boolean).join(' ');
  const list = document.createElement('div');
  list.className = 'lowi-tabs__list';
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', label);
  root.append(list);

  const tabs = items.map((text, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lowi-tabs__tab' + (i === hover ? ' is-hover' : '');
    b.id = `${id}-tab-${i}`;
    b.setAttribute('role', 'tab');
    b.textContent = text;
    list.append(b);
    return b;
  });
  const panelEls = (panels || []).map((content, i) => {
    const p = document.createElement('div');
    p.className = 'lowi-tabs__panel';
    p.id = `${id}-panel-${i}`;
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', tabs[i].id);
    p.tabIndex = 0;
    p.append(content);
    tabs[i].setAttribute('aria-controls', p.id);
    root.append(p);
    return p;
  });

  const select = (i, focus) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(j === i));
      t.tabIndex = j === i || (i == null && j === 0) ? 0 : -1;
    });
    panelEls.forEach((p, j) => { p.hidden = j !== i; });
    if (focus && i != null) tabs[i].focus();
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => { select(i); onChange?.(i); }));
  list.addEventListener('keydown', (e) => {
    const cur = tabs.indexOf(document.activeElement);
    if (cur < 0) return;
    const next = { ArrowRight: (cur + 1) % tabs.length, ArrowLeft: (cur - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
    onChange?.(next);
  });
  select(selected, false);
  return root;
}
