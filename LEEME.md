# WatchModHub

Web publicada en GitHub Pages: https://arieraa.github.io/watchmodhub/

## Lo único que necesitas editar: `data.js`

- **Enlaces de compra**: rellena `buyLink: ''` de cada pieza con tu enlace de afiliado de AliExpress Portals.
  Mientras esté vacío, la web muestra "Link coming soon" en vez de un botón roto.
- **Fotos**: deja `img: ''` y la web dibuja la pieza sola. Si subes una foto a la carpeta `images/`
  (cuadrada, 800x800, PNG con fondo transparente), pon `img: 'images/nombre.png'`.
- **Email y nombre** para los textos legales: `contactEmail` y `ownerName` dentro de `SITE_CONFIG`.
- **Piezas nuevas**: copia un bloque `{ ... },` completo, cambia el `id` (que no se repita) y los textos.

## Páginas

| Archivo | Qué es |
|---|---|
| `index.html` / `es/index.html` | Portada (inglés / español) |
| `builder.html` / `es/builder.html` | Configurador |
| `guide.html` / `es/guia.html` | Guía para principiantes |
| `about.html`, `privacy.html`, `terms.html`, `affiliate-disclosure.html` | Sobre nosotros y legal (inglés) |
| `es/legal.html` | Aviso legal, privacidad y afiliados (español) |

Si algún día cambias a un dominio propio, hay que actualizar la dirección en `sitemap.xml`, `robots.txt`
y en las etiquetas `canonical` / `og:` de cada página (pídeselo a Claude).
