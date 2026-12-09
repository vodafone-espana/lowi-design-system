import './divider.css';
import { createDivider } from './divider.js';

export default {
  title: 'Componentes/Divider',
  args: { orientation: 'Horizontal', style: 'Light' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['Horizontal', 'Vertical'] },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Dark = sobre fondo negro' },
  },
  render: (args) => {
    const box = document.createElement('div');
    box.className = args.style === 'Dark' ? 'sb-dark' : 'sb-light';
    box.style.cssText = args.orientation === 'Vertical' ? 'display:flex;gap:24px;height:120px;align-items:stretch' : 'display:grid;gap:16px;max-width:480px';
    const t = (s) => Object.assign(document.createElement('span'), { textContent: s, className: 'lowi-text-paragraph-size-3-regular' });
    box.append(t('Bloque de contenido'), createDivider(args), t('Bloque de contenido'));
    return box;
  },
  parameters: { docs: { description: { component: 'Línea divisoria horizontal o vertical para separar bloques de contenido relacionados. No se usa para crear espacio: para eso están los tokens de espaciado.\n\nTokens: `Border/Divider/strong` sobre blanco; `Background/Surface/default` sobre negro; grosor `Stroke/sm`.' } } },
};

export const Horizontal = {};
export const Vertical = { args: { orientation: 'Vertical' } };
export const Dark = { args: { style: 'Dark' } };
