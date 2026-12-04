import './textlink.css';
import { createTextlink } from './textlink.js';

const STATES = ['Default', 'Hover', 'Focus', 'Disabled'];
export default {
  title: 'Componentes/Textlink',
  render: (args) => createTextlink(args),
  args: { text: 'Ver más', size: 'Md', style: 'Light', showIcon: true, iconPosition: 'Right', state: 'Default' },
  argTypes: {
    text: { control: 'text', description: 'Texto del enlace: que diga adónde lleva' },
    size: { control: 'inline-radio', options: ['Md', 'Lg'], description: 'Md = Link/Size 3 · Lg = Link/Size 4' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Dark = sobre fondo negro' },
    showIcon: { control: 'boolean' },
    iconPosition: { control: 'inline-radio', options: ['Right', 'Left'] },
    state: { control: 'select', options: STATES, description: 'Solo para documentar; en uso real lo da la interacción' },
  },
  parameters: { docs: { description: { component: 'Enlace de texto para ir a otra página o abrir información. Para acciones, usa Button.\n\nNo usar textos genéricos («aquí», «más»), ni quitar el subrayado, ni cambiar colores. Sobre fondo negro, `Style=Dark`. El hover solo existe en escritorio.' } } },
};

export const Default = {};
export const Dark = { args: { style: 'Dark' }, parameters: { backgrounds: { default: 'Negro' } } };
export const Estados = {
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    for (const style of ['Light', 'Dark']) {
      const box = document.createElement('div');
      box.className = style === 'Dark' ? 'sb-dark' : 'sb-light';
      box.style.cssText = 'display:grid;grid-template-columns:repeat(4,max-content);gap:12px 40px;align-items:center';
      box.innerHTML = STATES.map((s) => `<div class="sb-label">${s}</div>`).join('');
      for (const size of ['Md', 'Lg']) for (const state of STATES) box.append(createTextlink({ size, style, state }));
      page.append(box);
    }
    return page;
  },
};
