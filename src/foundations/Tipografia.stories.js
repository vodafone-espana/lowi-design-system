import { TOKENS, tokensUnder, slug, esc, modeValue, resolve } from '../tokens/index.js';

export default {
  title: 'Fundamentos/Tipografía',
  parameters: {
    docs: { description: { component: 'Estilos de texto de Figma (Lowi/…) como clases CSS `.lowi-text-*`. El tamaño cambia solo en Tablet y Mobile a través de los tokens de tipografía.' } },
  },
};

const SAMPLE = { Heading: 'Tarifas que se adaptan a ti', Paragraph: 'Fibra y móvil sin permanencia, con todo lo que necesitas.', Link: 'Ver condiciones', Caption: 'Precio con IVA incluido. Consulta las condiciones de la oferta.', Reading: 'Un texto largo de blog se lee mejor con Roboto.', Number: '19,99€' };

function sizes(ref) {
  const fs = TOKENS[ref + '.font-size'];
  const lh = TOKENS[ref + '.line-height'];
  if (!fs) return '';
  const v = (t, m) => resolve(modeValue(t, m), m);
  const d = `${v(fs, 'Desktop')} / ${v(lh, 'Desktop')}`;
  const m = `${v(fs, 'Mobile')} / ${v(lh, 'Mobile')}`;
  return d === m ? `${d} en todos los tamaños` : `Desktop ${d} · Tablet y Mobile ${m}`;
}

export const Estilos = {
  render: () => {
    // Orden: por familia de estilo y, dentro, de mayor a menor tamaño (tokens.json guarda el orden en que se crearon en Figma).
    const GROUPS = ['Heading', 'Paragraph', 'Link', 'Number', 'Caption', 'Reading'];
    const WEIGHTS = ['ExtraBold', 'Bold', 'SemiBold', 'Medium', 'Regular'];
    const sizeOf = (t) => (t.path[2] === 'Decimal' ? 0 : Number((t.path[2].match(/\d+/) || [0])[0]));
    const sorted = [...tokensUnder('text-styles')].sort((a, b) =>
      GROUPS.indexOf(a.path[1]) - GROUPS.indexOf(b.path[1]) || sizeOf(b) - sizeOf(a) || WEIGHTS.indexOf(a.path.at(-1)) - WEIGHTS.indexOf(b.path.at(-1)));
    const items = sorted.map((t) => {
      const name = t.path.slice(1).join('/');
      const cls = 'lowi-text-' + slug(t.path.slice(1).join('-'));
      const group = t.path[1];
      const ref = t.$value.fontSize.replace(/[{}]/g, '').replace(/\.font-size$/, '');
      const family = t.$value.fontFamily.includes('roboto') ? 'Roboto' : 'Poppins';
      return `<tr>
        <td style="width:36%"><div class="sb-name">Lowi/${esc(name)}</div><div class="sb-code">.${cls}</div>
          <div class="sb-code">${family} · ${esc(sizes(ref))}</div></td>
        <td><div class="${cls}">${esc(SAMPLE[group] || 'Lowi')}</div></td>
      </tr>`;
    }).join('');
    return `<div class="sb-page"><h2>Estilos de texto</h2>
      <p class="sb-lead">Poppins para todo; Roboto solo en Caption (textos legales) y Reading (textos largos del blog). Cambia el viewport a Tablet o Mobile para ver los tamaños responsive.</p>
      <table class="sb-table"><thead><tr><th>Estilo</th><th>Ejemplo</th></tr></thead><tbody>${items}</tbody></table></div>`;
  },
};
