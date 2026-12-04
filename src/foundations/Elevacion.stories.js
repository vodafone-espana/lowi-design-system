import { esc } from '../tokens/index.js';

export default { title: 'Fundamentos/Elevación' };

const SHADOWS = [
  ['Center', 'Elevación general: tarjetas destacadas, desplegables.'],
  ['Down', 'Elementos que se separan del contenido de abajo.'],
  ['Up', 'Elementos fijos en la parte inferior (por ejemplo, una cesta).'],
];

export const Sombras = {
  render: () => `<div class="sb-page"><h2>Sombras</h2>
    <p class="sb-lead">Sobre fondo blanco. Cada sombra tiene su receta CSS completa en <span class="sb-code">--lowi-shadow-*-css</span>.</p>
    <div class="sb-row" style="gap:32px;padding:24px 0">${SHADOWS.map(([n, d]) => `
      <div style="width:220px"><div style="height:120px;border-radius:12px;background:var(--lowi-background-surface-default);box-shadow:var(--lowi-shadow-${n.toLowerCase()}-css)"></div>
      <div class="sb-name" style="margin-top:16px">Shadow/${n}</div><div class="sb-code">var(--lowi-shadow-${n.toLowerCase()}-css)</div><div class="sb-muted" style="font-size:13px">${esc(d)}</div></div>`).join('')}
    </div></div>`,
};
