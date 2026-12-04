import '../components.css';
import './toggle.css';
import { createToggle } from './toggle.js';

export default {
  title: 'Componentes/Toggle switch',
  render: (args) => createToggle(args),
  args: { label: 'Recibir notificaciones', checked: false, disabled: false },
  argTypes: {
    label: { control: 'text', description: 'Nombre accesible del interruptor' },
    checked: { control: 'boolean', description: 'Mode=True' },
    disabled: { control: 'boolean', description: 'State=Disabled' },
  },
  parameters: { docs: { description: { component: 'Interruptor que activa o desactiva algo al momento, sin pulsar «Guardar». En formularios que se envían después, usa Checkbox.\n\nEs un `<button role="switch">`: se activa con clic, Espacio o Intro.' } } },
};

export const Default = {};
export const Estados = {
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page';
    page.style.cssText = 'display:grid;grid-template-columns:repeat(2,max-content);gap:16px 32px;align-items:center';
    page.innerHTML = '<div class="sb-label">Mode=False</div><div class="sb-label">Mode=True</div>';
    for (const disabled of [false, true]) for (const checked of [false, true]) page.append(createToggle({ checked, disabled }));
    return page;
  },
};
