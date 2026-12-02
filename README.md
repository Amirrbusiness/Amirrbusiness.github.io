# Portafolio · Amir Rophail

Sitio estático (HTML + CSS + JS, sin build; Three.js se carga desde CDN) listo para GitHub Pages.

## Estructura
- `index.html` — todo el contenido (textos, experiencia, casos)
- `styles.css` — estilos y escenas 3D en CSS
- `main.js` — esfera ASCII, inclinación 3D con el mouse, contadores
- `logos3d.js` — logos de Inti, Tricapi y Vision en 3D (Three.js desde CDN; si no carga, se ve el logo plano)
- `assets/` — foto, logos y posters

## Publicar en GitHub Pages
1. Crear un repositorio llamado `amirrophail.github.io` (queda en https://amirrophail.github.io).
   Con otro nombre, la URL será `https://<usuario>.github.io/<repo>/`.
2. Subir el contenido de esta carpeta a la rama `main`.
3. En el repo: Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)`.

## Ver en local
Abrir `index.html` en el navegador, o servir la carpeta con cualquier servidor estático.
