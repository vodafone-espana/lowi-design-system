import './radio.css';
import { createRadio } from './radio.js';

export default {
  title: 'Componentes/Radiobutton',
  render: (args) => createRadio(args),
  args: { label: 'Fibra 1 Gb', checked: false, disabled: false, box: false, error: '' },
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean', description: 'Seleccionado (State=Active)' },
    disabled: { control: 'boolean' },
    box: { control: 'boolean', description: 'Box=On: opción dentro de una caja con borde' },
    error: { control: 'text', description: 'Texto de error (vacío = sin error)' },
  },
  parameters: { docs: { description: { component: 'Botón de opción para elegir una sola opción de un grupo de 2 a 5. Con más de 5 opciones, usa Dropdown; para una sola opción suelta, usa Checkbox.\n\nUsa `<input type="radio">` nativo: las flechas del teclado cambian de opción dentro del grupo.' } } },
};

export const Default = {};

function group(box, label) {
  const col = document.createElement('fieldset');
  col.className = 'sb-grid';
  col.style.cssText = 'border:0;padding:0;margin:0;min-width:320px;gap:12px';
  col.innerHTML = `<legend class="sb-label">${label}</legend>`;
  const name = `grupo-${box ? 'box' : 'simple'}`;
  col.append(
    createRadio({ name, box, label: 'Default' }),
    createRadio({ name, box, label: 'Active', checked: true }),
    createRadio({ name: name + '-d', box, label: 'Disabled', disabled: true }),
    createRadio({ name: name + '-e', box, label: 'Error', error: 'Elige una opción' }),
  );
  return col;
}

export const Estados = {
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-row';
    page.style.cssText = 'align-items:flex-start;gap:48px';
    page.append(group(false, 'Box=Off'), group(true, 'Box=On'));
    return page;
  },
};
