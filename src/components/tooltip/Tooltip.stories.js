import './tooltip.css';
import { createTooltip, createInfoTooltip, ARROWS } from './tooltip.js';

export default {
  title: 'Componentes/Tooltip',
  render: (args) => createTooltip(args),
  args: { text: 'Precio final con IVA incluido', style: 'Light', arrow: 'Down-center' },
  argTypes: {
    text: { control: 'text', description: 'Mensaje breve: una o dos líneas' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Light = caja gris oscura (fondos claros) · Dark = caja blanca (fondos oscuros)' },
    arrow: { control: 'select', options: ARROWS, description: 'Arrow position: hacia dónde está el elemento que explica' },
  },
  decorators: [(story) => { const d = document.createElement('div'); d.style.padding = '24px'; d.append(story()); return d; }],
  parameters: { docs: { description: { component: 'Mensaje breve que aparece al pasar el ratón o al enfocar un elemento, para aclarar un término o un icono.\n\nNo se usa para información imprescindible (debe estar visible) ni con enlaces o botones dentro.\n\nSe abre también con el teclado (foco) y se cierra con Escape. El disparador queda descrito por el tooltip con `aria-describedby`.' } } },
};

export const Default = {};
export const Dark = { args: { style: 'Dark' }, parameters: { backgrounds: { default: 'Negro' } } };

export const Flechas = {
  name: 'Posiciones de la flecha',
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page';
    page.style.cssText = 'padding:32px;max-width:none;display:grid;gap:32px';
    for (const style of ['Light', 'Dark']) {
      const box = document.createElement('div');
      box.className = style === 'Dark' ? 'sb-dark' : 'sb-light';
      box.style.cssText = 'display:grid;grid-template-columns:repeat(4,max-content);gap:40px 48px;padding:32px';
      for (const arrow of ARROWS) {
        const wrap = document.createElement('div');
        wrap.innerHTML = `<div class="sb-label">${style} · ${arrow}</div>`;
        wrap.append(createTooltip({ style, arrow, text: 'Precio final con IVA incluido' }));
        box.append(wrap);
      }
      page.append(box);
    }
    return page;
  },
};

export const EnUso = {
  name: 'En uso',
  render: () => {
    const p = document.createElement('div');
    p.className = 'sb-page';
    p.style.cssText = 'padding:120px 24px 24px;display:flex;align-items:center;gap:4px';
    p.innerHTML = '<span>Tarifa Fibra 1 Gb · 30 €/mes</span>';
    p.append(createInfoTooltip({ text: 'Precio final con IVA incluido. Sin permanencia.' }));
    return p;
  },
  parameters: { controls: { disable: true }, docs: { description: { story: 'Pasa el ratón por el icono o llega con Tab: aparece el tooltip. Escape lo cierra.' } } },
};
