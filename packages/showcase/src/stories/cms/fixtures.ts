const svgPlaceholder = (label: string, bg: string, fg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">` +
      `<rect width="600" height="360" fill="${bg}"/>` +
      `<text x="300" y="190" font-family="system-ui, sans-serif" font-size="42" font-weight="700" ` +
      `text-anchor="middle" fill="${fg}">${label}</text>` +
      `</svg>`
  )}`;

export const DEMO_IMAGE = svgPlaceholder("CMS Demo", "#0d6efd", "#ffffff");
export const DEMO_IMAGE_ALT = svgPlaceholder("Gallery", "#6f42c1", "#ffffff");
export const DEMO_IMAGE_SOFT = svgPlaceholder("Background", "#198754", "#ffffff");

export const DEMO_ARTICLES = [
  {
    id: "a1",
    label: "Primer artículo",
    description: "Contenido de ejemplo para la tarjeta del listado.",
  },
  {
    id: "a2",
    label: "Segundo artículo",
    description: "Otra tarjeta generada desde el fixture local.",
  },
  {
    id: "a3",
    label: "Tercer artículo",
    description: "Sin peticiones de red, solo props estáticas.",
  },
];

export const DEMO_MENU = [
  {
    name: "servicios",
    label: "Servicios",
    icon: "support",
    to: "/servicios",
    path: "/servicios",
    background: DEMO_IMAGE_SOFT,
  },
  {
    name: "productos",
    label: "Productos",
    icon: "check-circle",
    to: "/productos",
    path: "/productos",
  },
  {
    name: "contacto",
    label: "Contacto",
    icon: "circle-fill",
    to: "/contacto",
    path: "/contacto",
  },
];
