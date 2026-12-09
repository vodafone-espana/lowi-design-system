import './notification.css';
import '../textlink/textlink.css';
import { createNotification } from './notification.js';

const STATES = ['Info', 'Success', 'Warning', 'Error', 'Error list'];

export default {
  title: 'Componentes/Notifications',
  render: (args) => createNotification(args),
  args: { state: 'Info', title: 'Título del aviso', text: 'Texto del aviso con la información necesaria.', showIcon: true, showClose: true, showLink: true, linkText: 'Ver más' },
  argTypes: {
    state: { control: 'select', options: STATES },
    title: { control: 'text' },
    text: { control: 'text' },
    showIcon: { control: 'boolean', description: 'Left icon' },
    showClose: { control: 'boolean', description: 'Close icon' },
    showLink: { control: 'boolean', description: 'Link' },
    linkText: { control: 'text' },
  },
  parameters: { docs: { description: { component: 'Aviso en línea de información, éxito, aviso o error dentro de una página o formulario. Para avisos persistentes con acción, usa Card Notification.\n\nEl color de estado (`Status/*`) va en la barra lateral y el borde; el icono y el texto van en negro, como dice la guía. Los errores se anuncian al lector de pantalla (`role="alert"`).' } } },
};

export const Default = {};
export const Estados = {
  parameters: { controls: { disable: true } },
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    for (const state of STATES) {
      page.append(createNotification(state === 'Error list'
        ? { state, title: 'Revisa estos datos', items: ['El DNI no es válido', 'Falta el código postal'] }
        : { state, title: `Aviso de tipo ${state}`, text: 'Texto del aviso con la información necesaria.' }));
    }
    return page;
  },
};
