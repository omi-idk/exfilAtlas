# Fuentes y procedencia

Consulta del 24 de diciembre de 2026 UTC, con referencia de producto del 23 de diciembre. Los resultados describen las respuestas de esta sesión. Las páginas y catálogos cambian.

## Datos operativos

- [Tarkov.dev](https://tarkov.dev/api/) sirve una página dinámica. Se contrastó su [FAQ publicada en el repositorio](https://github.com/the-hideout/tarkov-dev/blob/main/src/pages/api-docs/index.jsx), blob Git `126a208e6e4d7acbf1db74664adcec912a7f31c4`. Declara acceso gratuito, caché hasta la siguiente actualización y traducciones por sufijo de idioma. Combina fuentes como la wiki, Tarkov Changes y escáneres. La gratuidad del servicio no establece derechos de redistribución de textos, mapas o imágenes.
- [Índice JSON](https://json.tarkov.dev/endpoints) respondió 200 y anuncia tres modos, idiomas `es`, `es-mx` y `en`, entre otros. Consultar [contratos](API_CONTRACTS.md) para la comprobación por recurso. La mención antigua a GraphQL en metadatos de la página no se usa para definir el contrato.
- [Noticias oficiales](https://www.escapefromtarkov.com/news) respondió 200 con una página que requiere renderizado adicional. No se pudieron confirmar notas de la versión 1.4.0.0 ni reglas de UNTAR Control. Se excluyen de los cálculos y del catálogo manual.
- La wiki de [Private Club](https://escapefromtarkov.fandom.com/wiki/Private_Club) y la de [misiones](https://escapefromtarkov.fandom.com/wiki/Quests) devolvieron 402. [Tarkov.Help](https://tarkov.help/) devolvió una pantalla de continuación. No aportaron evidencia independiente para validar los objetivos.

## Proyectos técnicos

| Referencia inspeccionada | Evidencia y decisión |
|---|---|
| [The Hideout](https://github.com/the-hideout), [web](https://github.com/the-hideout/tarkov-dev) y [gestor de datos](https://github.com/the-hideout/tarkov-data-manager) | GitHub identifica MIT en la web y GPL-3.0 en el gestor. Consultar el contrato público sin incorporar sus implementaciones. |
| [TarkovTracker](https://github.com/tarkovtracker-org/TarkovTracker) | GPL-3.0. Las incidencias orientan el diseño de filtros, sin copiar código ni interfaz. |
| [tarkov-data-overlay](https://github.com/tarkovtracker-org/tarkov-data-overlay) | Tanto la página como la [API de commits](https://api.github.com/repos/tarkovtracker-org/tarkov-data-overlay/commits) devolvieron 404. Sin versión ni licencia comprobables. Excluir hasta validar procedencia, permisos, esquema y diferencias por modo, fijar SHA y probar reversión. |
| [Traktov](https://github.com/elatano/traktov) | Referencia de terminología en español. Sin licencia visible en la portada consultada. Excluir código y recursos. La app móvil prescinde del seguimiento de posición en PC. |

No empaquetar catálogos descargados ni recursos de terceros con la aplicación. Antes de distribuir, aclarar derechos de almacenamiento, atribución y redistribución con cada titular. La licencia de un repositorio de software no cubre automáticamente los datos del juego.

## Necesidades recientes de la comunidad

Se revisaron [incidencias](https://github.com/tarkovtracker-org/TarkovTracker/issues) de los tres meses previos a la referencia. Son testimonios cualitativos, sin estimación de prevalencia.

| Fecha de apertura | Caso | Consecuencia |
|---|---|---|
| 20 nov | [#1527](https://github.com/tarkovtracker-org/TarkovTracker/issues/1527), actualización del 11 dic sobre una discrepancia entre catálogos al desbloquear a Ref | No completar ausencias con otra modalidad ni inferir disponibilidad. |
| 12 nov | [#1413](https://github.com/tarkovtracker-org/TarkovTracker/issues/1413), saber qué misión conviene realizar y por qué | El filtro Kappa solo acota resultados. Dejar la justificación de rutas de progresión para el motor futuro. |
| 12 nov | [#1412](https://github.com/tarkovtracker-org/TarkovTracker/issues/1412), objetivos de historia en la preparación de raid | Exigir coordenadas verificadas y contexto de capítulo antes de mostrar marcadores. |
| 25 sep | [#921](https://github.com/tarkovtracker-org/TarkovTracker/issues/921), orientación con puntos manuales | Priorizar anotaciones voluntarias en v0.3.0 antes de calcular rutas. |

Los hilos [1yovowh](https://www.reddit.com/r/EscapefromTarkov/comments/1yovowh/), [1x7l0li](https://www.reddit.com/r/EscapefromTarkov/comments/1x7l0li/) y [1wxst4m](https://www.reddit.com/r/EscapefromTarkov/comments/1wxst4m/) devolvieron páginas sin discusión legible. No se atribuyen opiniones a sus autores.
