import './label.css';
import { createLabel, createCounterLabel, LABEL_COLORS } from './label.js';

export default {
  title: 'Componentes/Label',
  render: (args) => createLabel(args),
  args: { text: 'Nuevo', color: 'Yellow', shadow: false },
  argTypes: {
    text: { control: 'text' },
    color: { control: 'select', options: LABEL_COLORS, description: 'Fondo con tokens Accent/* o Surface; el texto es negro o blanco según el contraste' },
    shadow: { control: 'boolean', description: 'Shadow=True: sombra Shadow/Center, para colocarla sobre imágenes' },
  },
  parameters: { docs: { description: { component: 'Etiqueta de color para destacar una novedad u oferta, sobre tarjetas, imágenes o precios («Nuevo», «Oferta»). No es interactiva.\n\nPara estados (disponible, agotado) se usa Tag.\n\nEn Mobile/Tablet (hasta 1023 px) es menos alta: el padding vertical pasa de Spacing/2 a Spacing/1.' } } },
};

export const Default = {};

export const Colores = {
  parameters: { controls: { disable: true }, backgrounds: { default: 'Gris' } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    for (const shadow of [false, true]) {
      const row = document.createElement('div');
      row.innerHTML = `<div class="sb-label">Shadow=${shadow ? 'True' : 'False'}</div>`;
      const wrap = document.createElement('div');
      wrap.className = 'sb-row';
      wrap.style.gap = '12px';
      for (const color of LABEL_COLORS) wrap.append(createLabel({ text: color, color, shadow }));
      row.append(wrap);
      page.append(row);
    }
    return page;
  },
};

export const CounterLabel = {
  name: 'Counter label',
  render: (args) => createCounterLabel(args),
  args: { text: 'Termina en', color: 'Yellow', shadow: false, days: 2, hours: 10, minutes: 30, seconds: 0, showSeconds: false },
  argTypes: {
    days: { control: { type: 'number', min: 0 } },
    hours: { control: { type: 'number', min: 0, max: 23 } },
    minutes: { control: { type: 'number', min: 0, max: 59 } },
    seconds: { control: { type: 'number', min: 0, max: 59 } },
    showSeconds: { control: 'boolean', description: 'En Figma los segundos están ocultos por defecto' },
  },
  parameters: { docs: { description: { story: 'Cuenta atrás de una oferta con fecha de fin real (nunca ficticia). Con la opción `end` (una fecha) se actualiza sola; aquí se muestran valores fijos.' } } },
};

export const CounterLabelEnVivo = {
  name: 'Counter label · en vivo',
  parameters: { controls: { disable: true } },
  render: () => {
    const end = new Date(Date.now() + ((2 * 24 + 5) * 3600 + 12 * 60) * 1000);
    return createCounterLabel({ end, showSeconds: true, color: 'Red' });
  },
};
