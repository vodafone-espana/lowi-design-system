import { tokensUnder, figmaName, cssVar, esc, resolve } from '../tokens/index.js';

export default { title: 'Fundamentos/Interacción' };

export const Iconos = {
  render: () => {
    const icons = tokensUnder('interaction.Icon').sort((a, b) => parseFloat(resolve(a.$value)) - parseFloat(resolve(b.$value)));
    const items = icons.map((t) => `<div style="width:150px"><div style="height:130px;display:flex;align-items:flex-end">
        <div style="width:var(${cssVar(t.path)});height:var(${cssVar(t.path)});border-radius:4px;background:var(--lowi-background-inverse-surface-default)"></div></div>
        <div class="sb-name" style="margin-top:8px">${esc(figmaName(t.path))}</div><div class="sb-code">${esc(resolve(t.$value))}</div>
        <div class="sb-muted" style="font-size:12px">${esc((t.$description || '').replace(/^Uso:\s*/, ''))}</div></div>`).join('');
    return `<div class="sb-page"><h2>Tamaños de icono</h2><p class="sb-lead">Iconos de interfaz (16–32) e iconos de producto (36–120). El área táctil es independiente del tamaño del icono.</p><div class="sb-row" style="align-items:flex-start">${items}</div></div>`;
  },
};

export const FocoYAreaTactil = {
  name: 'Foco y área táctil',
  render: () => `<div class="sb-page">
    <h2>Foco de teclado</h2>
    <p class="sb-lead">Anillo de <span class="sb-code">Focus/ring-width</span> (2 px) separado <span class="sb-code">Focus/ring-offset</span> (2 px), en <span class="sb-code">Border/Control/focus</span>. Sobre negro, <span class="sb-code">Border/Inverse/Control/focus</span>.</p>
    <div class="sb-row">
      <div class="sb-light"><div class="sb-label">Sobre blanco</div><div style="width:160px;height:44px;border-radius:500px;background:var(--lowi-background-action-primary-default);outline:var(--lowi-focus-ring-width) solid var(--lowi-border-control-focus);outline-offset:var(--lowi-focus-ring-offset)"></div></div>
      <div class="sb-dark"><div class="sb-label">Sobre negro</div><div style="width:160px;height:44px;border-radius:500px;background:var(--lowi-background-inverse-action-primary-default);outline:var(--lowi-focus-ring-width) solid var(--lowi-border-inverse-control-focus);outline-offset:var(--lowi-focus-ring-offset)"></div></div>
    </div>
    <h2>Área táctil mínima</h2>
    <p class="sb-lead"><span class="sb-code">Target/min</span>: ${esc(resolve(tokensUnder('interaction.Target')[0].$value))}. Todo elemento interactivo ocupa al menos este tamaño, aunque el icono sea más pequeño.</p>
    <div style="width:var(--lowi-target-min);height:var(--lowi-target-min);border:1px dashed var(--lowi-border-control-selected);background:var(--lowi-background-selection);display:flex;align-items:center;justify-content:center">
      <div style="width:var(--lowi-icon-md);height:var(--lowi-icon-md);border-radius:4px;background:var(--lowi-background-inverse-surface-default)"></div></div>
  </div>`,
};
