# Exfil Atlas · Plan. Loot. Extract.

Aplicación complementaria no oficial de Escape from Tarkov. Busca que un jugador pueda consultar una misión desde Android mientras juega en PC, incluso cuando pierde la conexión. Un usuario nuevo necesita reconocer nombres y requisitos. Un veterano necesita reducir rápidamente la lista por mapa y comerciante.

## Recorrido de aceptación de v0.1.0

1. Sin cuenta ni PC vinculada, seleccionar PvP Zone, PvE Zone o PvP Season. Al estrenar el dispositivo sin red, explicar que falta descargar el catálogo.
2. Con conexión, sincronizar una modalidad, mostrar fecha de actualización y buscar **Private Club**. Si está presente, contrastar ID, nombre, comerciante, mapa y objetivos con el JSON de ese modo. Si falta, informar la ausencia sin añadir una misión local.
3. Buscar el mismo ID por su nombre en español cuando haya traducción. Combinar filtros de comerciante y mapa, quitar los filtros y recuperar los resultados.
4. Abrir el detalle, reconocer información faltante y consultar la referencia externa de forma voluntaria. El contenido guardado debe seguir disponible en modo avión después de reiniciar la aplicación.
5. Cambiar de modalidad y comprobar que la descarga anterior se mantiene separada. Un fallo al actualizar debe conservar la última copia válida.

## Límites

La primera versión se centra en la consulta. La aceptación de misiones, el registro de progreso y las sugerencias de raid quedan en la [hoja de ruta](ROADMAP.md). La interfaz debe admitir español de México e inglés, respetar accesibilidad y mantener una identidad propia. El objetivo comunitario es código abierto, gratuito, sin publicidad, cuentas obligatorias, suscripciones ni telemetría forzada. La publicación requiere autorización y revisión de licencias.

Los criterios anteriores son objetivos. [Progreso](PROGRESS.md) registra el alcance demostrado.
