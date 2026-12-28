# Informe técnico de v0.1.0 · Foundation

Corte del 23 de diciembre de 2026 en México, 24 de diciembre UTC. Entrega local de desarrollo. La aceptación nativa sigue abierta.

## Implementación

Repositorio omi-idk/exfilAtlas, rama main, base e8759b8 con README. Directorio local exfil-atlas. Sin publicación ni cambios remotos. Node 24.22.3, npm 11.19.1, Git 2.56.1 y OpenJDK 21.0.13. Expo 58.1.5, React Native 0.88.2, React 19.3.0 y TypeScript estricto.

- RF-01 y RF-07 cubiertos solo como modelos y esquema. Sin editor, motor de progreso ni reglas estacionales.
- RF-02 incluye catálogo manual por modalidad, búsqueda, filtros y detalle. Ver [contrato y alcance de campos](API_CONTRACTS.md). Estado personal queda para v0.2.0. Historia se deshabilita sin evidencia. Algunos requisitos y recompensas aparecen en inglés o como identificadores externos.
- RF-09 incluye migración inicial, consulta local y sustitución atómica. Una lista no vacía parcialmente incompleta que respete el esquema podría pasar la validación. No hay recuperación de una actualización ya confirmada, respaldo JSON ni almacenamiento de mapas.

## Evidencia

| Control | Resultado local |
|---|---|
| npm install, npm ci --dry-run, expo install --check | Instalación y resolución correctas. Expo confirmó compatibilidad. npm avisó de dependencias obsoletas y del script no aprobado de @parcel/watcher |
| npm run lint, npm run typecheck y Prettier sobre app, src y tests | Sin errores ni avisos de lint. Formato correcto |
| npm test | 3 suites, 6 pruebas aprobadas |
| npm run test:live | 2 pruebas aprobadas, incluida la prueba local también ejecutada por separado |
| Catálogos descargados | 506 regular, 502 pve, 465 pvp-season. Private Club y Club Privado encontrados por FTS5 tras reabrir las tres copias |
| expo prebuild --no-install -p android | Generación en directorio temporal correcta. expo.sqlite.enableFTS=true y android:allowBackup=false |
| expo export -p android | Bundle Hermes de 3.8 MB según Metro. Tamaño del APK sin medir |

## Bloqueos y próximos controles

No se encontraron Android SDK, adb, Gradle de sistema ni dispositivo de prueba. Faltan compilación Gradle, lanzamiento, validación de expo-sqlite en Android, accesibilidad y mediciones físicas. Ver [protocolo](TESTING.md). No declarar v0.1.0 estable hasta completar la verificación nativa.

La licencia pública del proyecto y derechos de redistribución de datos quedan por resolver. No se incluyeron catálogos descargados ni recursos gráficos del juego. Las notas oficiales de temporada no pudieron confirmarse. Los límites de investigación y fuentes están en [DATA_SOURCES](DATA_SOURCES.md). Sin trabajo de implementación en v0.2.0.
