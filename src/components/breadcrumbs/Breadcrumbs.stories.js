import './breadcrumbs.css';
import { createBreadcrumbs } from './breadcrumbs.js';

const LEVELS = ['Inicio', 'Particulares', 'Fibra y móvil', 'Tarifas', 'Fibra 1 Gb', 'Fibra 1 Gb + 2 líneas', 'Condiciones', 'Detalle de la oferta'];
const trail = (n) => LEVELS.slice(0, n).map((text, i) => (i === n - 1 ? { text } : { text, href: '#' }));

export default {
  title: 'Componentes/Breadcrumbs',
  render: ({ levels, ...args }) => createBreadcrumbs({ ...args, items: trail(levels) }),
  args: { levels: 3, style: 'Light', mobile: false },
  argTypes: {
    levels: { control: { type: 'range', min: 1, max: 8 }, description: 'Item: número de niveles, de la home a la página actual' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Dark = sobre fondo negro' },
    mobile: { control: 'boolean', description: 'Vista Tablet/Mobile (en uso real la da el ancho de pantalla: hasta 1023 px)' },
  },
  parameters: { docs: { description: { component: 'Ruta de navegación que indica dónde está el usuario. Se usa en páginas de segundo nivel o más profundas; no en la home ni en procesos de compra.\n\nEn Desktop se ve la ruta completa; con más de 6 niveles se recorta a «Inicio › … › 5 últimos», y «…» despliega el resto. En Tablet y Mobile se queda solo el enlace al nivel anterior, con chevron a la izquierda.\n\nEs un `nav` con una lista ordenada; la página actual lleva `aria-current="page"` y los chevrons son decorativos.' } } },
};

export const Default = {};
export const Largo = { name: 'Más de 6 niveles', args: { levels: 8 } };
export const Mobile = { name: 'Tablet / Mobile', args: { levels: 4, mobile: true } };
export const Dark = { args: { style: 'Dark', levels: 4 }, parameters: { backgrounds: { default: 'Negro' } } };
