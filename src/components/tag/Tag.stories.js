import './tag.css';
import { createTag, TAG_COLORS } from './tag.js';

export default {
  title: 'Componentes/Tag',
  render: (args) => createTag(args),
  args: { text: 'El texto va aquí', color: 'Yellow', size: 'Big', showIcon: true },
  argTypes: {
    text: { control: 'text' },
    color: { control: 'select', options: TAG_COLORS, description: 'Fondo con tokens Accent/*; el texto es negro o blanco según el contraste' },
    size: { control: 'inline-radio', options: ['Big', 'Small'], description: 'Big = Paragraph/Size 3 · Small = Paragraph/Size 2' },
    showIcon: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: 'Etiqueta pequeña con texto e icono opcional: categorías, características o filtros aplicados. No es un botón.\n\nEl icono es intercambiable (en Figma es un placeholder); aquí se muestra uno de ejemplo.' } } },
};

export const Default = {};
export const Colores = {
  parameters: { controls: { disable: true }, backgrounds: { default: 'Gris' } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    for (const size of ['Big', 'Small']) {
      const row = document.createElement('div');
      row.innerHTML = `<div class="sb-label">${size}</div>`;
      const wrap = document.createElement('div');
      wrap.className = 'sb-row';
      wrap.style.gap = '12px';
      for (const color of TAG_COLORS) wrap.append(createTag({ text: color, color, size }));
      row.append(wrap);
      page.append(row);
    }
    return page;
  },
};
