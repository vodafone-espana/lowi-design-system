import './tabs.css';
import { createTabs } from './tabs.js';

const MAIN = ['Fibra', 'Móvil', 'Fibra + móvil', 'Fibra + TV', 'Solo TV', 'Ofertas'];
const SECONDARY = ['Todas', '5G', 'Ilimitadas', 'Con datos', 'Prepago', 'Otras'];

export default {
  title: 'Componentes/Tabs',
  render: ({ count, ...args }) => createTabs({ ...args, items: (args.type === 'Main' ? MAIN : SECONDARY).slice(0, count) }),
  args: { type: 'Main', count: 3, selected: 0, style: 'Light' },
  argTypes: {
    type: { control: 'inline-radio', options: ['Main', 'Secondary'], description: 'Main = pestañas principales · Secondary = subsecciones o filtros' },
    count: { control: { type: 'range', min: 2, max: 6 }, description: 'Show Item N: número de pestañas' },
    selected: { control: { type: 'number', min: 0, max: 5 }, description: 'Pestaña seleccionada' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Solo Secondary: Dark = sobre fondo negro' },
  },
  parameters: { docs: { description: { component: 'Pestañas para cambiar entre secciones de contenido de una misma página. Para ir a otras páginas se usan enlaces.\n\n**Tabs Main**: pestañas principales. **Tabs Secondary**: menor peso visual, para subsecciones o filtros; admite ninguna seleccionada (Selection=None).\n\nSiguen el patrón de pestañas de WAI-ARIA: `tablist`, `tab` con `aria-selected` y `tabpanel`. Con el teclado se cambia de pestaña con ← →, Inicio y Fin, y Tab sale del grupo.' } } },
};

export const Main = {};

export const MainEstados = {
  name: 'Main · estados',
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    page.innerHTML = '<div class="sb-label">Default · Active (Fibra) · Hover (Móvil)</div>';
    page.append(createTabs({ items: MAIN.slice(0, 4), selected: 0, hover: 1 }));
    return page;
  },
};

export const Secondary = { args: { type: 'Secondary', count: 6 } };
export const SecondaryDark = { name: 'Secondary · Dark', args: { type: 'Secondary', count: 6, style: 'Dark' }, parameters: { backgrounds: { default: 'Negro' } } };

export const ConContenido = {
  name: 'Con contenido',
  parameters: { controls: { disable: true } },
  render: () => createTabs({
    items: ['Fibra', 'Móvil', 'Fibra + móvil'],
    panels: ['Tarifas solo de fibra, de 300 Mb a 1 Gb.', 'Tarifas de móvil con datos ilimitados o por gigas.', 'Combina fibra y móvil y ahorra cada mes.'],
  }),
};
