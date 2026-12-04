import '../tokens.css';
import '../src/storybook.css';
import '../src/components/button/button.css';

/** Viewports = lienzos de diseño de Lowi (layout · Screen/*). */
const viewports = {
  desktop: { name: 'Desktop · 1280', styles: { width: '1280px', height: '800px' } },
  tablet: { name: 'Tablet · 768', styles: { width: '768px', height: '1024px' } },
  mobile: { name: 'Mobile · 360', styles: { width: '360px', height: '740px' } },
};

/** @type { import('@storybook/html').Preview } */
const preview = {
  parameters: {
    layout: 'padded',
    viewport: { viewports },
    backgrounds: {
      default: 'Blanco',
      values: [
        { name: 'Blanco', value: '#ffffff' },
        { name: 'Gris', value: '#f3f3f3' },
        { name: 'Negro', value: '#0d0d0d' },
      ],
    },
    controls: { expanded: true },
    options: {
      storySort: { order: ['Introducción', 'Fundamentos', ['Color', 'Tipografía', 'Espaciado', 'Elevación', 'Interacción'], 'Componentes'] },
    },
  },
};
export default preview;
