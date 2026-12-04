import { createButton } from './button.js';

const APPEARANCES = ['Primary', 'Secondary', 'Tertiary', 'Assisted'];
const STATES = ['Default', 'Hover', 'Active', 'Disabled'];

export default {
  title: 'Componentes/Button',
  render: (args) => createButton(args),
  args: { label: 'Contratar', appearance: 'Primary', style: 'Light', state: 'Default' },
  argTypes: {
    label: { control: 'text', description: 'Texto del botón' },
    appearance: { control: 'inline-radio', options: APPEARANCES, description: 'Rol de la acción' },
    style: { control: 'inline-radio', options: ['Light', 'Dark'], description: 'Dark = sobre fondo negro' },
    state: { control: 'select', options: STATES, description: 'Estado (solo para documentar; en uso real lo da la interacción)' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Botón de Lowi · Components, construido solo con tokens.',
          '',
          '- **Primary** (negro): acción principal en app y en la mayoría de módulos.',
          '- **Secondary** (rojo): acción principal en módulos de captación web (Herobanner, landings), por resultado de test.',
          '- **Tertiary**: acción secundaria, con borde.',
          '- **Assisted** (verde): acciones asistidas.',
          '',
          'Tokens: fondo `Background/Action/<Rol>/<estado>`, texto `Foreground/Action/<Rol>/<estado>`, estilo `Paragraph/Size 3/SemiBold`, radio `Radius/pill`, relleno `Spacing/3` (arriba y abajo) y `Spacing/6` (lados), área mínima `Target/min`.',
        ].join('\n'),
      },
    },
  },
};

export const Default = {};

export const Dark = {
  args: { style: 'Dark' },
  parameters: { backgrounds: { default: 'Negro' } },
};

function matrix(style) {
  const wrap = document.createElement('div');
  wrap.className = style === 'Dark' ? 'sb-dark' : 'sb-light';
  wrap.style.display = 'grid';
  wrap.style.gridTemplateColumns = `110px repeat(${STATES.length}, max-content)`;
  wrap.style.gap = '16px 24px';
  wrap.style.alignItems = 'center';
  wrap.innerHTML = `<div></div>${STATES.map((s) => `<div class="sb-label">${s}</div>`).join('')}`;
  for (const a of APPEARANCES) {
    const label = document.createElement('div');
    label.className = 'sb-label';
    label.textContent = a;
    wrap.append(label, ...STATES.map((state) => createButton({ label: 'Contratar', appearance: a, style, state })));
  }
  return wrap;
}

export const Estados = {
  render: () => {
    const page = document.createElement('div');
    page.className = 'sb-page sb-grid';
    page.append(matrix('Light'), matrix('Dark'));
    return page;
  },
  parameters: { controls: { disable: true } },
};
