# Lowi Design System

Tokens y Storybook del sistema de diseño de Lowi.

| Archivo | Qué es |
|---|---|
| `tokens.json` | Tokens en formato DTCG (W3C Design Tokens), generados desde Figma › Lowi · Foundations |
| `tokens.css` | Los mismos tokens como variables CSS `--lowi-*`, con Tablet y Mobile por media queries |
| `src/` | Páginas y componentes de Storybook |

## Ver el Storybook en local

Necesitas Node.js 20 o superior.

```bash
npm install
npm run storybook
```

Se abre en http://localhost:6006.

## Publicarlo

Este repositorio incluye un workflow (`.github/workflows/storybook.yml`) que publica Storybook en GitHub Pages en cada cambio en `main`.
Para activarlo, una sola vez: **Settings › Pages › Source: GitHub Actions**.

## Actualizar los tokens

`tokens.json` y `tokens.css` no se editan a mano: se regeneran desde Figma y se sustituyen aquí. Las páginas de Fundamentos se actualizan solas.
