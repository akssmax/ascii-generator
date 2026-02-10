/**
 * Geist font setup for Vite. Font files are served from public/fonts/
 * (copied from node_modules/geist/dist/fonts/).
 */

const fontUrls = {
  geistSans: "/fonts/geist-sans/Geist-Variable.woff2",
  geistMono: "/fonts/geist-mono/GeistMono-Variable.woff2",
  geistPixelSquare: "/fonts/geist-pixel/GeistPixel-Square.woff2",
  geistPixelGrid: "/fonts/geist-pixel/GeistPixel-Grid.woff2",
  geistPixelCircle: "/fonts/geist-pixel/GeistPixel-Circle.woff2",
  geistPixelTriangle: "/fonts/geist-pixel/GeistPixel-Triangle.woff2",
  geistPixelLine: "/fonts/geist-pixel/GeistPixel-Line.woff2",
} as const

export { fontUrls }

export const fontFamily = {
  sans: '"Geist Sans", ui-sans-serif, system-ui, sans-serif',
  mono: '"Geist Mono", ui-monospace, monospace',
  pixelSquare: '"Geist Pixel Square", ui-monospace, monospace',
  pixelGrid: '"Geist Pixel Grid", ui-monospace, monospace',
  pixelCircle: '"Geist Pixel Circle", ui-monospace, monospace',
  pixelTriangle: '"Geist Pixel Triangle", ui-monospace, monospace',
  pixelLine: '"Geist Pixel Line", ui-monospace, monospace',
} as const

export function getGeistFontFaceCSS(urls: typeof fontUrls = fontUrls): string {
  return `
@font-face {
  font-family: 'Geist Sans';
  src: url(${JSON.stringify(urls.geistSans)}) format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Geist Mono';
  src: url(${JSON.stringify(urls.geistMono)}) format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Geist Pixel Square';
  src: url(${JSON.stringify(urls.geistPixelSquare)}) format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Geist Pixel Grid';
  src: url(${JSON.stringify(urls.geistPixelGrid)}) format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Geist Pixel Circle';
  src: url(${JSON.stringify(urls.geistPixelCircle)}) format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Geist Pixel Triangle';
  src: url(${JSON.stringify(urls.geistPixelTriangle)}) format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Geist Pixel Line';
  src: url(${JSON.stringify(urls.geistPixelLine)}) format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
:root {
  --font-geist-sans: 'Geist Sans', ui-sans-serif, system-ui, sans-serif;
  --font-geist-mono: 'Geist Mono', ui-monospace, monospace;
  --font-geist-pixel-square: 'Geist Pixel Square', ui-monospace, monospace;
  --font-geist-pixel-grid: 'Geist Pixel Grid', ui-monospace, monospace;
  --font-geist-pixel-circle: 'Geist Pixel Circle', ui-monospace, monospace;
  --font-geist-pixel-triangle: 'Geist Pixel Triangle', ui-monospace, monospace;
  --font-geist-pixel-line: 'Geist Pixel Line', ui-monospace, monospace;
}
`
}
