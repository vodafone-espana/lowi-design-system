import './divider.css';
import { createDivider, DIVIDER_COLORS } from './divider.js';

const t = (s) => Object.assign(document.createElement('span'), { textContent: s, className: 'lowi-text-paragraph-size-3-regular' });

export default {
  title: 'Componentes/Divider',
  args: { orientation: 'Horizontal', style: 'Light', color: 'Strong' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['Horizontal', 'Vertical'] },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Dark = sobre fondo negro' },
    color: { control: 'inline-radio', options: ['Subtle', 'Default', 'Strong'], description: 'Subtle = filas de listas o tablas · Default = separación estándar · Strong = separación marcada. En Dark no hay Subtle (se muestra Default).' },
  },
  render: (args) => {
    const box = document.createElement('div');
    box.className = args.style === 'Dark' ? 'sb-dark' : 'sb-light';
    box.style.cssText = args.orientation === 'Vertical' ? 'display:flex;gap:24px;height:120px;align-items:stretch' : 'display:grid;gap:16px;max-width:480px';
    box.append(t('Bloque de contenido'), createDivider(args), t('Bloque de contenido'));
    return box;
  },
  parameters: { docs: { description: { component: 'Línea divisoria horizontal o vertical para separar bloques de contenido relacionados. No se usa para crear espacio: para eso están los tokens de espaciado.\n\nGrosor `Stroke/sm`. Colores:\n\n| Color | Light (fondo blanco) | Dark (fondo negro) |\n|---|---|---|\n| Subtle | `Border/Divider/subtle` | — |\n| Default | `Border/Divider/default` | `Border/Inverse/Divider/default` |\n| Strong | `Border/Divider/strong` | `Border/Inverse/Divider/strong` |' } } },
};

export const Horizontal = {};
export const Vertical = { args: { orientation: 'Vertical' } };
export const Dark = { args: { style: 'Dark' } };

export const Colores = {
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    page.style.gap = '24px';
    for (const style of ['Light', 'Dark']) {
      const box = document.createElement('div');
      box.className = style === 'Dark' ? 'sb-dark' : 'sb-light';
      box.style.cssText = 'display:grid;gap:20px;max-width:480px';
      for (const color of DIVIDER_COLORS[style]) {
        const row = document.createElement('div');
        row.innerHTML = `<div class="sb-label">${style} · ${color}</div>`;
        row.append(createDivider({ style, color }));
        box.append(row);
      }
      page.append(box);
    }
    return page;
  },
};
