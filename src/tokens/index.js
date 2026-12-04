// Lectura de tokens.json (formato DTCG) para las páginas de Storybook.
// tokens.json y tokens.css se generan desde Figma › Lowi · Foundations: no se editan a mano.
import raw from '../../tokens.json';

export const RAW = raw;
export const MODES = ['Desktop', 'Tablet', 'Mobile'];

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Aplana el árbol: { 'theme.Background.Surface.default': { $type, $value, path, … } } */
function flatten(node, path = [], out = {}) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$') || !value || typeof value !== 'object') continue;
    const p = [...path, key];
    if ('$value' in value) out[p.join('.')] = { ...value, path: p };
    else flatten(value, p, out);
  }
  return out;
}
export const TOKENS = flatten(raw);

/** Nombre del token tal como aparece en Figma: Background/Surface/default */
export const figmaName = (path) => path.slice(1).join('/');

/** Variable CSS de tokens.css: --lowi-background-surface-default */
export const cssVar = (path) => '--lowi-' + slug(path.slice(1).join('-'));

/** Valor del token en un modo (Desktop por defecto) */
export function modeValue(token, mode = 'Desktop') {
  const modes = token.$extensions?.['com.lowi.modes'] || {};
  if (mode === 'Mobile') return modes.Mobile ?? modes.Tablet ?? token.$value;
  if (mode === 'Tablet') return modes.Tablet ?? token.$value;
  return token.$value;
}

const ALIAS = /^\{([^}]+)\}$/;
/** Referencia a la que apunta el token, si es un alias: 'primitives.Neutral.000' */
export const aliasOf = (value) => (typeof value === 'string' && ALIAS.test(value) ? value.match(ALIAS)[1] : null);

/** Valor final, siguiendo los alias */
export function resolve(value, mode = 'Desktop', depth = 0) {
  const ref = aliasOf(value);
  if (!ref || depth > 10) return value;
  const target = TOKENS[ref];
  return target ? resolve(modeValue(target, mode), mode, depth + 1) : value;
}

/** Todos los tokens bajo un prefijo: tokensUnder('theme.Background') */
export const tokensUnder = (prefix) =>
  Object.entries(TOKENS).filter(([p]) => p === prefix || p.startsWith(prefix + '.')).map(([, t]) => t);

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Separa la descripción de un token de color en Uso / No usar / Pareja */
export function splitDescription(text = '') {
  const parts = {};
  for (const [label, key] of [['Uso:', 'uso'], ['No usar:', 'noUsar'], ['Pareja:', 'pareja']]) {
    const i = text.indexOf(label);
    if (i === -1) continue;
    const rest = text.slice(i + label.length);
    const next = ['Uso:', 'No usar:', 'Pareja:'].map((l) => rest.indexOf(l)).filter((n) => n > 0);
    parts[key] = rest.slice(0, next.length ? Math.min(...next) : undefined).trim();
  }
  return parts;
}
