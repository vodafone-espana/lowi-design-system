// Muestra todos los SVG de la carpeta /icons del repositorio (exportados desde Figma › Lowi · Icons).
// Para añadir o actualizar iconos basta con subir los SVG a /icons: esta página los recoge sola.
const files = import.meta.glob('../../icons/**/*.svg', { query: '?raw', import: 'default', eager: true });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Agrupa por carpeta: icons/actions/close.svg → grupo «actions», nombre «close»
function groups() {
  const out = {};
  for (const [path, svg] of Object.entries(files)) {
    const rel = path.replace(/^.*?\/icons\//, '').replace(/\.svg$/, '');
    const parts = rel.split('/').map((p) => p.trim());
    const name = parts.pop();
    const group = parts.join(' / ') || 'otros';
    (out[group] ||= []).push({ name, rel, svg });
  }
  for (const g of Object.values(out)) g.sort((a, b) => a.name.localeCompare(b.name));
  const isF = (g) => (/^feature\b/i.test(g) ? 1 : 0);
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => isF(a) - isF(b) || a.localeCompare(b)));
}

export default {
  title: 'Fundamentos/Iconos',
  parameters: {
    docs: { description: { component: 'Iconos de Figma › Lowi · Icons, exportados como SVG en la carpeta `icons` del repositorio. Los iconos de sistema toman el color del texto (currentColor).' } },
  },
};

export const Libreria = {
  name: 'Librería',
  args: { size: 24, featureSize: 48, filtro: '' },
  argTypes: {
    size: { control: 'inline-radio', options: [16, 20, 24, 32], description: 'Iconos de sistema (tokens Icon/sm, md, lg, xl)' },
    featureSize: { control: 'inline-radio', options: [36, 48, 80, 120], description: 'Iconos Feature (tokens Icon/feature-sm, md, lg, xl)' },
    filtro: { control: 'text', description: 'Buscar por nombre' },
  },
  render: ({ size, featureSize, filtro }) => {
    const all = groups();
    const q = (filtro || '').toLowerCase().trim();
    const count = Object.values(all).flat().length;
    if (!count) {
      return `<div class="sb-page"><h2>Iconos</h2><p class="sb-lead">Todavía no hay iconos. Exporta los SVG desde Figma › Lowi · Icons y súbelos a la carpeta <span class="sb-code">icons</span> del repositorio.</p></div>`;
    }
    const sections = Object.entries(all).map(([group, icons]) => {
      const list = icons.filter((i) => !q || i.rel.toLowerCase().includes(q));
      if (!list.length) return '';
      // Los iconos Feature (carpeta icons/feature) son a color: se respetan sus colores y se muestran a su tamaño.
      const feature = /^feature\b/i.test(group);
      const px = feature ? featureSize : size;
      const cells = list.map((i) => {
        // Los iconos de sistema vienen en #0D0D0D: se pasan a currentColor para que hereden el color del texto.
        const svg = feature ? i.svg : i.svg.replace(/fill="#0D0D0D"/gi, 'fill="currentColor"').replace(/stroke="#0D0D0D"/gi, 'stroke="currentColor"');
        return `<div style="width:${Math.max(112, px + 24)}px;text-align:center" title="${esc(i.rel)}">
          <div style="height:${Math.max(56, px + 16)}px;display:flex;align-items:center;justify-content:center"><span style="display:inline-flex;width:${px}px;height:${px}px">${svg.replace(/<svg([^>]*)>/, (m, attrs) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')} width="${px}" height="${px}">`)}</span></div>
          <div class="sb-code" style="font-size:11px">${esc(i.name)}</div></div>`;
      }).join('');
      return `<h2 style="font-size:18px">${esc(group)} <span class="sb-muted" style="font-size:13px;font-weight:400">${list.length}</span></h2><div class="sb-row" style="gap:8px">${cells}</div>`;
    }).join('');
    return `<div class="sb-page"><h2>Iconos</h2><p class="sb-lead">${count} iconos de Lowi · Icons. Usa «size» (sistema), «featureSize» (iconos Feature) y «filtro» para buscar.</p>${sections}</div>`;
  },
};
