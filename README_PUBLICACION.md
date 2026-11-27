# Jonathan López · Executive Profile 2026

## Abrir y publicar

**Vista local:** abre `index.html` con un navegador moderno. El contenido y las visualizaciones SVG funcionan aun si el navegador no puede acceder a D3; sus mejoras (arrastre, zoom, simulación de fuerzas y animaciones) requieren acceso a D3 7.9.0 desde jsDelivr mediante HTTPS.

**Publicación en Netlify (recomendado):** descomprime el paquete y arrastra **la carpeta del sitio** (que contiene `index.html`, `app.js`, `styles.css`, `_headers` y `assets/`) a https://app.netlify.com/drop. Netlify procesa `_headers`, incluyendo la Content Security Policy.

**GitHub Pages:** sube el contenido de la carpeta a un repositorio, habilita Pages. GitHub Pages no procesa `_headers`; configura las cabeceras de seguridad con un proxy o alojamiento que las admita. La política CSP dentro del HTML sí está incluida.

**OneDrive:** sirve para guardar/copiar estos archivos, no es recomendable para servir una página pública con HTML y JavaScript.

## Qué contiene

- `index.html`: documento HTML semántico y accesible.
- `styles.css`: estilos propios, responsive, sin fuentes externas.
- `app.js`: traducción automática ES/EN según idioma del navegador, selección manual y tres visualizaciones interactivas. D3 7.9.0 mejora las visualizaciones cuando está disponible.
- `assets/jonathan-retrato.webp`: fotografía aportada por el propietario (comprimida para rendimiento; sin cambios de rostro).
- `assets/CV_Jonathan_Lopez_2026_Sin_Referencias.pdf`: copia del **último CV 2026** con la sección de referencias eliminada mediante redacción permanente.
- `assets/social-preview.jpg`, `assets/favicon.svg`: identidad visual local.
- `_headers`: configuración de seguridad para hosting compatible (p. ej. Netlify).

## Identidad visual derivada de la fotografía

- Verde profundo `#182e25` — contraste con entorno natural y camisa oscura.
- Verde oliva `#7f9466` — vegetación en la imagen.
- Marfil `#f4f2ea` — tono claro del blazer y balance editorial.
- Arena/latón `#b99b74` — acento cálido discreto.
- Gris piedra `#65726b` — superficies urbanas y contraste tipográfico.

## Seguridad y privacidad

- Sitio estático: no requiere base de datos ni autentificación y no tiene formularios ni endpoints propios.
- No incluye cookies, píxeles de rastreo, analíticas ni enlaces a terceros con parámetros de seguimiento.
- CSP restrictiva: scripts propios y versión fija de D3 desde `cdn.jsdelivr.net`; sin ejecución inline de JavaScript; bloquea conexiones XHR/fetch/WebSocket, iframes, objetos incrustados y envío de formularios.
- Cabeceras para evitar enmarcado (`frame-ancestors`/`X-Frame-Options`), impedir sniffing MIME y restringir permisos del navegador.
- La política de seguridad **no garantiza protección absoluta**: revisa la versión del D3 de terceros antes de una publicación corporativa. Para eliminar completamente la dependencia externa, aloja una copia íntegra y verificada de D3 7.9.x en `assets/vendor/`, cambia la etiqueta `<script>` y limita `script-src 'self'`.
- La fotografía y el contacto son datos públicos cuando se publica el sitio. Revisa expresamente el correo y teléfono del CV descargable antes de hacerlo público.

## Fidelidad a la fuente

Base documental: `JONATHAN LÓPEZ | LinkedIn 2026.pdf`, adjuntado por el propietario el 18 de noviembre de 2026. Cargos, fechas, formación y acreditaciones son transcritos o traducidos desde esa versión. No se incluyen nombres, teléfonos ni información de la sección de referencias personales. No se inventaron ingresos, montos recuperados, indicadores de impacto, porcentajes de dominio ni cargos directivos no documentados. Las visualizaciones representan **relaciones conceptuales**, periodos documentados y **presencia de actividades en el CV**, no evaluaciones cuantitativas.

## Pruebas

Prueba funcional automatizada realizada sobre un documento de desarrollo con CSS y JS embebidos *solo para la prueba*, ya que el entorno de navegación automatizada impide abrir URLs locales. La versión entregada mantiene CSS/JS externos y CSP. Escenarios verificados: escritorio 1440×900 y móvil 390×844, español e inglés, modo automático, filtros, grafo y nodos, cronología, matriz, apertura/cierre modal, ausencia de errores JS y de desbordamiento horizontal. El modo SVG local fue probado; el acceso remoto a la biblioteca D3 no pudo validarse en esta red restringida.

Mapa internacional: cartografía Natural Earth, distribuida por world-atlas 2.0.2, proyección Natural Earth de D3.
