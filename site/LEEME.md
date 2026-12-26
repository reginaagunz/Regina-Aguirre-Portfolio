# Portfolio de Regina Aguirre

Sitio estático (HTML, CSS, JavaScript y GSAP). No requiere instalar ni compilar nada.

## Publicarlo
1. Descomprime el ZIP.
2. Entra a https://app.netlify.com/drop y arrastra la carpeta `site` completa.
3. Netlify te da un enlace. En Cloudflare Pages: Create > Pages > Upload assets.
Para verlo en tu computadora, abre `index.html` (necesita internet para fuentes y GSAP).

## Actualizarlo (todo en content.js, con cualquier editor de texto)
- Contacto y CV: llena `contact`. Lo que esté vacío no aparece. Para el CV, pon el PDF junto a index.html y escribe su nombre en `cv`.
- Proyectos: copia un bloque `{id:...}`. El orden del archivo es el orden del sitio. `status` cambia el estado.
- Imágenes: guárdalas en `img/` como .webp y escribe el nombre sin extensión.
- Certificados y Playground: agrega una línea en `certs` o `playground`.
- Experiencia, educación e introducción están en `app.js`, dentro de `home()`.
Guarda y vuelve a arrastrar la carpeta a Netlify.
Para volver a ver la intro, usa una ventana privada.
