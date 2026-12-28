# Contratos JSON · v0.1.0

Consulta del 24 de diciembre de 2026 UTC (23 de diciembre en Ciudad de México). GET de [endpoints](https://json.tarkov.dev/endpoints) antes de consultar los datos. [Documentación](https://tarkov.dev/api/). La base es https://json.tarkov.dev. En la tabla, M representa regular, pve y pvp-season. Cada ruta parametrizada respondió HTTP 200 en las tres modalidades, salvo la excepción indicada.

| Ruta | Forma observada bajo data |
|---|---|
| /endpoints | endpoints con path y translations, gameModes y languages |
| /M/tasks | tasks por ID, questItems, achievements, prestige en regular |
| /M/tasks_en, /M/tasks_es-mx, /M/tasks_es | diccionario de textos |
| /M/maps, /M/maps_en | maps por ID y otros conjuntos, diccionario en la segunda ruta |
| /M/items, /M/items_en | items por ID y categorías, diccionario en la segunda ruta |
| /M/traders, /M/traders_en | comerciantes por ID, diccionario en la segunda ruta |
| /M/hideout | estaciones por ID |
| /M/barters, /M/crafts | arreglos de ofertas y recetas |
| /M/prices/590c695186f7741e566b64a2 | serie con priceMin, price y timestamp. No asumir moneda. Para 569668774bdc2da2298b4568 se obtuvo 404 en los tres modos |
| /pvp-season/season | id, name, start, end, imageLink, perks |
| /status | generalStatus, currentStatuses, messages del juego |

## Importación

Solo se descargan tasks y los seis diccionarios del modo elegido. La fuente entrega claves en name y description. El arreglo translations de la respuesta principal describe rutas, no contiene los textos. Se resuelven títulos y objetivos en inglés y español mexicano, con respaldo en español y luego inglés para los objetivos. Un título sin español se guarda como null. Para mapas y artículos se observó el sufijo « Name» y para comerciantes « Nickname». Estos datos se muestran en inglés o mediante ID si falta el texto.

El adaptador valida con Zod, exige coincidencia de ID y clave, título inglés y catálogo no vacío. Un fallo HTTP, JSON inválido o vencimiento a los 45 segundos interrumpe la carga. Las descargas no tienen una versión común garantizada. La respuesta regular/tasks anunció ETag, Last-Modified del 23 de diciembre de 2026 22:53:13 GMT y max-age de 691200 segundos. La fecha local de sincronización no garantiza actualidad del juego. No se distribuyen catálogos ni imágenes. La documentación pública no basta para acreditar derechos de redistribución.

## Verificación de Private Club

Se procesaron con parseTasks 506 misiones de regular, 502 de pve y 465 de pvp-season, todas con título español en esta muestra. Las tres incluyeron **Private Club / Club Privado**, ID 675c3582f6ddc329a90f9c6d, Skier, Customs. Los objetivos piden obtener la billetera y entregarla. Se observaron 3000 XP, 450 euros, reputación 0.1, kappaRequired falso y ninguna llave en neededKeys. El requisito globalVariable 6a59f3ba06c8949abad30871 ≥ 1 no acredita disponibilidad. [Enlace provisto](https://escapefromtarkov.fandom.com/wiki/Private_Club).

Los IDs coincidieron en esta muestra. Falta confirmar estabilidad longitudinal. Los filtros usan kappaRequired y presencia de requiredPrestige (prerrequisito de prestigio, no misión para obtenerlo). Sin señal de historia, story queda null. Se muestran requisitos parciales y recompensas finales de experiencia, objetos y reputación. No se interpretan desbloqueos, demoras, fracaso, condiciones lógicas ni reglas de temporada.
