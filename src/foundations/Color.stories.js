import { tokensUnder, figmaName, cssVar, resolve, aliasOf, esc, splitDescription } from '../tokens/index.js';

export default {
  title: 'Fundamentos/Color',
  parameters: {
    docs: { description: { component: 'Colores de Lowi · Foundations. En componentes y módulos se usan siempre los tokens de tema (por función); los primitivos solo existen para que el tema apunte a ellos.' } },
  },
};

const GROUPS = [
  ['theme.Background', 'Fondos', 'Superficies y fondos de acciones. Cada fondo indica con qué color de texto va en pareja y su contraste.'],
  ['theme.Foreground', 'Texto e iconos', 'Un icono junto a un texto usa el mismo token que el texto.'],
  ['theme.Border', 'Bordes', 'Divisores decorativos y contornos de controles (estos últimos con contraste mínimo de 3:1).'],
  ['theme.Status', 'Estados', 'Indicador, borde y barra de estado. No se usan en texto.'],
  ['theme.Accent', 'Decoración', 'Solo rellenos decorativos (etiquetas, ilustraciones). Nunca texto ni estados.'],
  ['theme.Brand', 'Marca', 'Solo logo y grafismos de marca.'],
];

function rows(tokens) {
  return tokens.map((t) => {
    const value = resolve(t.$value);
    const ref = aliasOf(t.$value);
    const d = splitDescription(t.$description);
    const detail = d.uso
      ? `<div>${esc(d.uso)}</div>${d.noUsar ? `<div class="sb-muted">No usar: ${esc(d.noUsar)}</div>` : ''}${d.pareja ? `<div class="sb-muted">Pareja: ${esc(d.pareja)}</div>` : ''}`
      : `<div class="sb-muted">${esc(t.$description)}</div>`;
    return `<tr>
      <td><div class="sb-swatch"><span style="background:var(${cssVar(t.path)})"></span></div></td>
      <td><div class="sb-name">${esc(figmaName(t.path))}</div><div class="sb-code">var(${cssVar(t.path)})</div>
        <div class="sb-code">${esc(value)}${ref ? ` · ${esc(ref.split('.').slice(1).join('/'))}` : ''}</div></td>
      <td>${detail}</td>
    </tr>`;
  }).join('');
}

const table = (tokens) =>
  `<table class="sb-table"><thead><tr><th style="width:72px"></th><th style="width:34%">Token</th><th>Uso</th></tr></thead><tbody>${rows(tokens)}</tbody></table>`;

export const Tema = {
  render: () =>
    `<div class="sb-page">${GROUPS.map(([prefix, title, lead]) => `<h2>${title}</h2><p class="sb-lead">${lead}</p>${table(tokensUnder(prefix))}`).join('')}</div>`,
};

export const Primitivos = {
  render: () =>
    `<div class="sb-page"><h2>Primitivos</h2><p class="sb-lead">Paleta base. No se aplican directamente: usa siempre un token de tema.</p>${table(tokensUnder('primitives'))}</div>`,
};
