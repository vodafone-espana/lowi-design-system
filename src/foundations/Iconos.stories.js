// Muestra los SVG de la carpeta /icons del repositorio (exportados desde Figma › Lowi · Icons).
// - icons/<grupo>/…          → iconos de sistema (página «Sistema» de Figma), monocolor.
// - icons/feature/<grupo>/…  → iconos de producto (página «Feature (mid-render)»), a color.
// Para añadir o actualizar iconos basta con subir los SVG: estas páginas los recogen solas.
const files = import.meta.glob('../../icons/**/*.svg', { query: '?raw', import: 'default', eager: true });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Agrupa por carpeta. kind: 'system' | 'feature'. Quita los espacios que añade Figma al exportar («actions/ close.svg»). */
function groups(kind) {
  const out = {};
  for (const [path, svg] of Object.entries(files)) {
    const parts = path.replace(/^.*?\/icons\//, '').replace(/\.svg$/, '').split('/').map((p) => p.trim());
    const isFeature = parts[0].toLowerCase() === 'feature';
    if ((kind === 'feature') !== isFeature) continue;
    if (isFeature) parts.shift();
    const name = parts.pop();
    if (/=/.test(name)) continue; // iconos con estados: se muestran aparte (statefulIcons)
    const group = parts.join(' / ') || 'otros';
    (out[group] ||= []).push({ name, rel: `${group}/${name}`, svg });
  }
  for (const g of Object.values(out)) g.sort((a, b) => a.name.localeCompare(b.name));
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

/** Iconos con estados (en Figma son un set de variantes, p. ej. info / map-marker): «State=Default, Breakpoint=Desktop-map-marker.svg». */
function statefulIcons() {
  const out = {};
  for (const [path, svg] of Object.entries(files)) {
    const parts = path.replace(/^.*?\/icons\//, '').replace(/\.svg$/, '').split('/').map((p) => p.trim());
    const file = parts.pop();
    if (!/=/.test(file)) continue;
    const folder = parts[parts.length - 1] || '';
    // Figma exporta «Propiedades-nombre»: se quita el nombre del final
    const propsText = folder && file.endsWith(`-${folder}`) ? file.slice(0, -(folder.length + 1)) : file;
    const props = Object.fromEntries(propsText.split(',').map((kv) => kv.trim().split('=')));
    const name = parts.filter((p) => p.toLowerCase() !== 'feature').join(' / ');
    (out[name] ||= []).push({ props, svg });
  }
  return out;
}

function statefulSection() {
  const all = statefulIcons();
  return Object.entries(all).map(([name, variants]) => {
    const ORDER = ['Default', 'Hover', 'Selected', 'Active', 'Disabled', 'Desktop', 'Tablet', 'Mobile'];
    const sortBy = (a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99);
    const states = [...new Set(variants.map((v) => v.props.State))].sort(sortBy);
    const bps = [...new Set(variants.map((v) => v.props.Breakpoint))].sort(sortBy);
    const head = `<tr><th></th>${bps.map((b) => `<th>${esc(b)}</th>`).join('')}</tr>`;
    const rows = states.map((st) => `<tr><th style="text-align:left">${esc(st)}</th>${bps.map((b) => {
      const v = variants.find((x) => x.props.State === st && x.props.Breakpoint === b);
      const size = v ? (v.svg.match(/width="(\d+)"/) || [])[1] : '';
      return `<td style="padding:12px 24px 12px 0;vertical-align:middle">${v ? `<div style="display:flex;align-items:center;gap:12px">${v.svg}<span class="sb-code">${size} px</span></div>` : '—'}</td>`;
    }).join('')}</tr>`).join('');
    return `<h2 style="font-size:18px">${esc(name)} <span class="sb-tag">con estados</span></h2>
      <p class="sb-lead">En Figma es un set de variantes: State (${states.map(esc).join(', ')}) · Breakpoint (${bps.map(esc).join(', ')}). Se usa a su tamaño propio, no con los tokens Icon/feature-*.</p>
      <table class="sb-table" style="width:auto">${head}${rows}</table>`;
  }).join('');
}

function page({ kind, size, filtro }) {
  const all = groups(kind);
  const q = (filtro || '').toLowerCase().trim();
  const count = Object.values(all).flat().length;
  const title = kind === 'feature' ? 'Iconos Feature' : 'Iconos de sistema';
  if (!count) {
    const where = kind === 'feature' ? 'icons/feature' : 'icons';
    return `<div class="sb-page"><h2>${title}</h2><p class="sb-lead">Todavía no hay iconos. Exporta los SVG desde Figma › Lowi · Icons y súbelos a la carpeta <span class="sb-code">${where}</span> del repositorio.</p></div>`;
  }
  const lead = kind === 'feature'
    ? `${count} iconos de producto (mid-render), a color. No se usan dentro de controles. Tamaños: tokens Icon/feature-*.`
    : `${count} iconos monocolor: toman el color del texto (currentColor). Tamaños: tokens Icon/sm, md, lg y xl.`;
  const sections = Object.entries(all).map(([group, icons]) => {
    const list = icons.filter((i) => !q || i.rel.toLowerCase().includes(q));
    if (!list.length) return '';
    const cells = list.map((i) => {
      // Los de sistema vienen en #0D0D0D y se pasan a currentColor; los Feature conservan sus colores.
      let svg = kind === 'feature' ? i.svg : i.svg.replace(/fill="#0D0D0D"/gi, 'fill="currentColor"').replace(/stroke="#0D0D0D"/gi, 'stroke="currentColor"');
      svg = svg.replace(/<svg([^>]*)>/, (m, attrs) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')} width="${size}" height="${size}">`);
      return `<div style="width:${Math.max(112, size + 24)}px;text-align:center" title="${esc(i.rel)}">
        <div style="height:${Math.max(56, size + 16)}px;display:flex;align-items:center;justify-content:center"><span style="display:inline-flex;width:${size}px;height:${size}px">${svg}</span></div>
        <div class="sb-code" style="font-size:11px">${esc(i.name)}</div></div>`;
    }).join('');
    return `<h2 style="font-size:18px">${esc(group)} <span class="sb-muted" style="font-size:13px;font-weight:400">${list.length}</span></h2><div class="sb-row" style="gap:8px">${cells}</div>`;
  }).join('');
  const extra = kind === 'feature' && !q ? statefulSection() : '';
  return `<div class="sb-page"><h2>${title}</h2><p class="sb-lead">${lead}</p>${sections}${extra}</div>`;
}

export default {
  title: 'Fundamentos/Iconos',
  parameters: {
    docs: { description: { component: 'Iconos de Figma › Lowi · Icons, exportados como SVG en la carpeta `icons` del repositorio.' } },
  },
};

export const Sistema = {
  args: { size: 24, filtro: '' },
  argTypes: {
    size: { control: 'inline-radio', options: [16, 20, 24, 32], description: 'Tokens Icon/sm, md, lg, xl' },
    filtro: { control: 'text', description: 'Buscar por nombre' },
  },
  render: ({ size, filtro }) => page({ kind: 'system', size, filtro }),
};

export const Feature = {
  args: { size: 48, filtro: '' },
  argTypes: {
    size: { control: 'inline-radio', options: [36, 48, 80, 120], description: 'Tokens Icon/feature-sm, md, lg, xl' },
    filtro: { control: 'text', description: 'Buscar por nombre' },
  },
  render: ({ size, filtro }) => page({ kind: 'feature', size, filtro }),
};
