# Sistema visual de Exfil Atlas · 0.1.0

El catálogo es la entrada. La brújula y el nombre identifican la app sin utilizar emblemas del juego. La barra inferior cambia de modalidad y limpia los filtros de categorías, mapas y comerciantes. Se inhabilita durante una descarga. El buscador conserva los nombres originales para reconocer las misiones entre idiomas. El detalle permite regresar a la lista y abrir una fuente externa solo a petición.

## Componentes en apps/mobile/src/ui.tsx

| Uso | Decisión |
| --- | --- |
| Page | Área segura y columna centrada de hasta 800 dp |
| Txt | Inter regular 15, semibold 16 y 23, JetBrains Mono 12 para metadatos |
| Button | Área táctil mínima de 48 dp, radio de 6 dp, selección anunciada al lector |
| Espaciado | 4, 8, 12, 16 y 24 dp |
| Separación | Línea de 1 dp en #3A443F |
| Fondo y superficie | #111514 y #252C29 |
| Texto, títulos y metadatos | #C6CBC4, #F1F4ED y #A4ADA6 |
| Selección y avisos | #9EAF86 con texto oscuro y #D6B779 sobre fondo oscuro |
| Iconografía | Lucide de 20 dp como referencia, etiquetas accesibles en controles |
| Movimiento | Sin transiciones propias. Indicador de actividad durante sincronización |

## Idioma y estados

La interfaz toma el primer idioma del dispositivo. Usa inglés para en y español de México en los demás casos. El control EN/ES cambia el idioma durante la sesión. Las traducciones del nombre dependen de la fuente. Se indica en el detalle cuando falta el nombre traducido. Los datos de origen pueden quedar en inglés.

Un error de descarga se muestra junto al catálogo local si existe. Una búsqueda vacía ofrece limpiar los filtros. La ausencia de datos no equivale a una condición falsa. Las categorías sin información se deshabilitan y se explican en la ventana de filtros.

## Verificación pendiente en dispositivo

Comprobar TalkBack, texto al 200 %, navegación con teclado abierto, orientación horizontal y área segura en tablet. Confirmar que los errores se anuncien y que los controles de modalidad sean legibles en pantallas estrechas.
