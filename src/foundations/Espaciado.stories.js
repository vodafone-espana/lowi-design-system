import { tokensUnder, figmaName, cssVar, esc, modeValue, resolve, MODES } from '../tokens/index.js';

export default {
  title: 'Fundamentos/Espaciado',
  parameters: {
    docs: { description: { component: 'Espaciado, radios, trazos y layout. Los valores de Tablet y Mobile se aplican solos con las media queries de tokens.css.' } },
  },
};

const values = (t) => MODES.map((m) => resolve(modeValue(t, m), m));
const modesCells = (t) => values(t).map((v) => `<td class="sb-code">${esc(v)}</td>`).join('');
const head = `<th>Token</th><th>Desktop</th><th>Tablet</th><th>Mobile</th>`;

export const Espaciado = {
  render: () => {
    const rows = tokensUnder('spacing-radius-stroke.Spacing')
      .sort((a, b) => Number(a.path.at(-1)) - Number(b.path.at(-1)))
      .map((t) => `<tr><td><div class="sb-name">${esc(figmaName(t.path))}</div><div class="sb-code">var(${cssVar(t.path)})</div></td>${modesCells(t)}
        <td style="width:40%"><div class="sb-bar" style="width:var(${cssVar(t.path)})"></div></td></tr>`).join('');
    return `<div class="sb-page"><h2>Espaciado</h2>
      <p class="sb-lead">0–4: interior de componentes, fijos. 5–8: relleno y separación de componente. 9–13: separación entre bloques y secciones de página.</p>
      <table class="sb-table"><thead><tr>${head}<th>Muestra (viewport actual)</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  },
};

export const Radios = {
  render: () => {
    const items = tokensUnder('spacing-radius-stroke.Radius')
      .sort((a, b) => parseFloat(resolve(a.$value)) - parseFloat(resolve(b.$value)))
      .map((t) => `<div style="text-align:center;width:120px"><div style="width:96px;height:64px;margin:0 auto 8px;background:var(--lowi-background-surface-subtle);border:2px solid var(--lowi-border-divider-strong);border-radius:var(${cssVar(t.path)})"></div>
        <div class="sb-name">${esc(figmaName(t.path))}</div><div class="sb-code">${esc(resolve(t.$value))}</div></div>`).join('');
    return `<div class="sb-page"><h2>Radios</h2><p class="sb-lead">Iguales en Desktop, Tablet y Mobile. Radius/pill para botones, tags y píldoras.</p><div class="sb-row">${items}</div></div>`;
  },
};

export const TrazosYLayout = {
  name: 'Trazos y layout',
  render: () => {
    const stroke = tokensUnder('spacing-radius-stroke.Stroke').map((t) => `<tr><td><div class="sb-name">${esc(figmaName(t.path))}</div><div class="sb-code">var(${cssVar(t.path)})</div></td>${modesCells(t)}<td class="sb-muted">${esc(t.$description)}</td></tr>`).join('');
    const layout = tokensUnder('layout').map((t) => `<tr><td><div class="sb-name">${esc(figmaName(t.path))}</div><div class="sb-code">var(${cssVar(t.path)})</div></td>${modesCells(t)}<td class="sb-muted">${esc(t.$description)}</td></tr>`).join('');
    return `<div class="sb-page"><h2>Trazos</h2><table class="sb-table"><thead><tr>${head}<th>Uso</th></tr></thead><tbody>${stroke}</tbody></table>
      <h2>Layout</h2><p class="sb-lead">Desktop ≥1024 px, Tablet 768–1023 px, Mobile &lt;768 px.</p>
      <table class="sb-table"><thead><tr>${head}<th>Uso</th></tr></thead><tbody>${layout}</tbody></table></div>`;
  },
};
