import './checkbox.css';
import { createCheckbox } from './checkbox.js';

export default {
  title: 'Componentes/Checkbox',
  render: (args) => createCheckbox(args),
  args: { label: 'Acepto las condiciones', size: '01', checked: false, disabled: false, error: '' },
  argTypes: {
    label: { control: 'text' },
    size: { control: 'inline-radio', options: ['01', '02'], description: '01 = Paragraph/Size 3 · 02 = Paragraph/Size 4' },
    checked: { control: 'boolean', description: 'Marcada (State=Active)' },
    disabled: { control: 'boolean' },
    error: { control: 'text', description: 'Texto de error (vacío = sin error)' },
  },
  parameters: { docs: { description: { component: 'Casilla para marcar una o varias opciones independientes: aceptación de condiciones, filtros o selección múltiple.\n\nNo usar para opciones excluyentes (usa Radiobutton) ni para activar algo al momento (usa Toggle switch). Usa un `<input type="checkbox">` nativo: funciona con teclado y lector de pantalla.' } } },
};

export const Default = {};
export const Estados = {
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-row';
    page.style.cssText = 'align-items:flex-start;gap:48px';
    for (const size of ['01', '02']) {
      const col = document.createElement('div');
      col.className = 'sb-grid';
      col.innerHTML = `<div class="sb-label">Size ${size}</div>`;
      col.append(
        createCheckbox({ size, label: 'Default' }),
        createCheckbox({ size, label: 'Active', checked: true }),
        createCheckbox({ size, label: 'Disabled', disabled: true }),
        createCheckbox({ size, label: 'Error', error: 'Tienes que aceptar las condiciones' }),
      );
      page.append(col);
    }
    return page;
  },
};
