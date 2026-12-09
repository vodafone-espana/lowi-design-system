import './input.css';
import { createInput } from './input.js';

const STATES = ['Default', 'Hover', 'Focus', 'Active', 'Filled', 'Error', 'Success', 'Disabled'];

export default {
  title: 'Componentes/Input text',
  render: (args) => createInput(args),
  args: { label: 'Nombre y apellidos', value: '', placeholder: 'Escribe aquí', prefix: '', supportText: '', errorText: 'Revisa este dato', state: 'Default', style: 'Light', type: 'text' },
  argTypes: {
    label: { control: 'text', description: 'Label text: siempre visible' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    prefix: { control: 'text', description: 'Show Prefix + Prefix (p. ej. +34)' },
    supportText: { control: 'text', description: 'Show Support text + Support text' },
    errorText: { control: 'text' },
    state: { control: 'select', options: STATES, description: 'Solo para documentar; en uso real lo dan la interacción y la validación' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Dark = sobre fondo negro' },
    type: { control: 'select', options: ['text', 'email', 'tel', 'password'] },
  },
  parameters: { docs: { description: { component: 'Campo de una línea con etiqueta, ayuda y validación. El tipo de dato se resuelve con propiedades, no con variantes: teléfono = prefijo +34; ICC = prefijo 8934 + texto de ayuda.\n\nEl placeholder nunca sustituye a la etiqueta. El error se asocia al campo con `aria-invalid` y `aria-describedby`.\n\nPendiente en código: icono izquierdo, mostrar/ocultar contraseña y sugerencias (predictivo).' } } },
};

export const Default = {};
export const Telefono = { name: 'Teléfono', args: { label: 'Teléfono', prefix: '+34', placeholder: '600 000 000', type: 'tel' } };
export const Dark = { args: { style: 'Dark' }, parameters: { backgrounds: { default: 'Negro' } } };

function grid(style) {
  const box = document.createElement('div');
  box.className = style === 'Dark' ? 'sb-dark' : 'sb-light';
  box.style.cssText = 'display:grid;grid-template-columns:repeat(4,288px);gap:24px 32px;align-items:start';
  for (const state of STATES) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `<div class="sb-label">${state}</div>`;
    wrap.append(createInput({ state, style, value: ['Active', 'Filled', 'Error', 'Success'].includes(state) ? 'María García' : '' }));
    box.append(wrap);
  }
  return box;
}

export const Estados = {
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    page.style.cssText = 'padding:24px;max-width:none';
    page.append(grid('Light'), grid('Dark'));
    return page;
  },
};
