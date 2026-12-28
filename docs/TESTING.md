# Verificación

Ejecutar los comandos del README en apps/mobile. Node 24 incluye node:sqlite y ejecuta TypeScript sin compilar para la prueba local. Puede emitir un aviso MODULE_TYPELESS_PACKAGE_JSON al cargar módulos TypeScript. El resultado de las pruebas está en [PROGRESS](PROGRESS.md).

| Nivel | Cobertura | Límites |
|---|---|---|
| Jest, src/api.test.ts | ID estable, traducción alternativa, títulos ausentes, rechazos y enlaces | Datos de prueba reducidos |
| React Native Testing Library | Cambio de idioma, detalle sin enlace, combinación de filtros y categoría desconocida | Inyecta datos locales y simula enrutador y localización. Sin dispositivo |
| test:offline | Migrar, escribir dos modos con el mismo ID, provocar duplicado, rechazar catálogo vacío, reabrir, buscar con tildes y símbolos, comprobar perfil y revisión | El adaptador de pruebas traduce las operaciones de Expo a SQLite de Node. No reproduce la concurrencia de Android |
| test:live | Además descarga las tres modalidades, cierra y reabre la base y busca ambos títulos de Private Club sin nuevas llamadas HTTP | Requiere internet al principio. Cambios en el contrato o la misión pueden romper la prueba |
| GitHub Actions | Flujo móvil configurado sin peticiones de datos del juego | Sin ejecución remota en esta entrega |

## Aceptación pendiente en Android

1. Registrar equipo, Android, versión y variante de compilación. Comprobar instalación limpia sin conexión, estado vacío y error recuperable.
2. Sincronizar por separado los tres modos. Verificar búsqueda y detalle de Club Privado en ambos idiomas. Comparar cada campo con la fuente del día. Confirmar que no se presenta como aceptada ni disponible.
3. Interrumpir una descarga y verificar la fecha previa. En variante release sin Metro, forzar cierre, activar modo avión y repetir la búsqueda. Alternar modos y comprobar que no se cruzan registros.
4. Verificar cambio de tamaño de texto, pantalla pequeña, TalkBack, retorno del navegador y restauración tras segundo plano. Medir según PERFORMANCE.md. Automatizar con Maestro cuando haya una instalación Android verificable.
