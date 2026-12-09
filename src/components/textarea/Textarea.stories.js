import './textarea.css';
import { createTextarea } from './textarea.js';

const STATES = ['Default', 'Hover', 'Focus', 'Active', 'Filled', 'Success', 'Error'];

export default {
  title: 'Componentes/Text area',
  render: (args) => createTextarea(args),
  args: { label: 'Comentarios', value: '', placeholder: 'Escribe aquí', required: false, supportText: 'Máximo 500 caracteres', errorText: 'Revisa este campo', successText: 'Recibido', maxLength: 500, state: 'Default' },
  argTypes: {
    label: { control: 'text', description: 'Label: siempre visible' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    required: { control: 'boolean', description: 'Show Required' },
    supportText: { control: 'text', description: 'Support text (con icono)' },
    errorText: { control: 'text', description: 'Error text' },
    successText: { control: 'text', description: 'Success text' },
    maxLength: { control: { type: 'number', min: 1 } },
    state: { control: 'select', options: STATES, description: 'Solo para documentar; en uso real lo dan la interacción y la validación' },
  },
  parameters: { docs: { description: { component: 'Campo de texto de varias líneas con etiqueta, ayuda y validación, para mensajes o comentarios largos. Para datos cortos se usa Input text.\n\nSigue las mismas reglas que Input text: el borde pasa de 1 a 2 px en hover y foco, y el error se asocia al campo con `aria-invalid` y `aria-describedby`. El usuario puede estirarlo en vertical; la barra de scroll es la del navegador.' } } },
};

export const Default = {};

export const Estados = {
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page';
    page.style.cssText = 'padding:24px;max-width:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:24px 32px;align-items:start';
    for (const state of STATES) {
      const wrap = document.createElement('div');
      wrap.innerHTML = `<div class="sb-label">${state}</div>`;
      const value = ['Active', 'Filled', 'Error', 'Success'].includes(state) ? 'Me gustaría cambiar mi tarifa.' : '';
      wrap.append(createTextarea({ state, value, supportText: 'Máximo 500 caracteres' }));
      page.append(wrap);
    }
    return page;
  },
};
