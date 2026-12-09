import './accordion.css';
import '../textlink/textlink.css';
import { createAccordion, createAccordionList, createAccordionCard, createAccordionCardList } from './accordion.js';

const FAQ = [1, 2, 3, 4].map((i) => ({ title: `Pregunta frecuente ${i}`, content: `Respuesta de ejemplo a la pregunta ${i}. Aquí va el texto que se muestra al abrir el acordeón.` }));
const wrap = (node, w = 664) => { const d = document.createElement('div'); d.style.maxWidth = `${w}px`; d.append(node); return d; };

export default {
  title: 'Componentes/Accordion',
  render: (args) => wrap(createAccordion(args), 690),
  args: { type: 'Item', title: 'Pregunta frecuente', content: 'Respuesta de ejemplo. Aquí va el texto que se muestra al abrir el acordeón.', expanded: false, style: 'Light' },
  argTypes: {
    type: { control: 'inline-radio', options: ['Item', 'Single', 'Box'], description: 'Item = Accordion list item · Single = suelto, sin borde · Box = suelto en caja negra' },
    title: { control: 'text' },
    content: { control: 'text', description: 'Paragraph' },
    expanded: { control: 'boolean', description: 'Expand' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Solo Item: Dark = sobre fondo negro' },
  },
  parameters: { docs: { description: { component: 'Contenido desplegable con título. Se usa para preguntas frecuentes y contenido secundario; nunca para información imprescindible, que debe verse sin abrir nada.\n\n**Accordion list** agrupa varios (FAQ, máximo 10 sin agrupar). **Single** y **Box** son acordeones sueltos. **Accordion card** muestra los datos de una tienda.\n\nCada acordeón es un botón con `aria-expanded` dentro de un encabezado, y el contenido es una región asociada. Se abre con clic, Enter o Espacio.' } } },
};

export const Item = { name: 'Accordion list item' };
export const ItemDark = { name: 'Accordion list item · Dark', args: { style: 'Dark' }, parameters: { backgrounds: { default: 'Negro' } } };
export const Single = { name: 'Accordion single', args: { type: 'Single', title: 'Título del contenido desplegable' }, render: (args) => wrap(createAccordion(args), 1240) };
export const Box = { name: 'Accordion box', args: { type: 'Box', title: 'Título del contenido desplegable' }, render: (args) => wrap(createAccordion(args), 1240) };

export const List = {
  name: 'Accordion list',
  args: { style: 'Light' },
  argTypes: { type: { table: { disable: true } }, title: { table: { disable: true } }, content: { table: { disable: true } }, expanded: { table: { disable: true } } },
  render: ({ style }) => wrap(createAccordionList({ items: FAQ.map((f, i) => ({ ...f, expanded: i === 0 })), style })),
};
export const ListDark = { ...List, name: 'Accordion list · Dark', args: { style: 'Dark' }, parameters: { backgrounds: { default: 'Negro' } } };

export const Card = {
  name: 'Accordion card',
  parameters: { controls: { disable: true } },
  render: () => wrap(createAccordionCard({ expanded: true }), 362),
};
export const CardList = {
  name: 'Accordion card list',
  parameters: { controls: { disable: true } },
  render: () => wrap(createAccordionCardList({ stores: [
    { expanded: true },
    { name: 'Nombre de la tienda 2', address: 'Calle de ejemplo, 2 · 28000 Madrid' },
    { name: 'Nombre de la tienda 3', address: 'Calle de ejemplo, 3 · 28000 Madrid' },
  ] }), 362),
};
