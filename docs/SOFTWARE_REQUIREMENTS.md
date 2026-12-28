# Requisitos verificables

La columna de aceptación indica cómo validar cada entrega. Las filas futuras no describen prestaciones instaladas.

| ID | Primera fase | Contrato de aceptación |
|---|---|---|
| RF-01 Perfiles | 0.1 modelo, 0.2 uso | Representar nivel, USEC/BEAR, lealtad, modalidad e identidad estacional. Dos perfiles sobre la misma misión deben conservar avances distintos. |
| RF-02 Misiones | 0.1 | Adaptar JSON por ID, buscar nombres en inglés y español, combinar mapa, comerciante y modo. Mostrar objetivos, requisitos, dependencias, llaves, recompensas y referencia según disponibilidad. Filtrar Kappa, historia y prestigio solo con evidencia. Estado personal depende de RF-03. |
| RF-03 Progresión | 0.2 | Evaluar nivel, facción, lealtad, AND/OR, objetivos, modo y temporada. Distinguir bloqueada, disponible, activa, parcial, completada y sin verificar. Exigir confirmación y permitir corrección. |
| RF-04 Planificación | 0.3 | Seleccionar mapa, partida, inicio y objetivos activos. Generar lista de preparación y advertir sobre salidas condicionadas. Una condición desconocida impide asegurar la extracción. |
| RF-05 Objetos | 0.4 | Buscar, registrar cantidades y asignar unidades a misiones, Kappa, refugio y fabricación. Explicar conservar, posible necesidad, excedente o información insuficiente. Probar una unidad FIR frente a dos consumos. |
| RF-06 Mapas 2D | 0.3 | Probar zoom, capas, pisos, puntos de interés, marcadores y descarga opcional en un mapa autorizado. Comparar Skia y Leaflet aislado según rendimiento y mantenimiento. Excluir 3D y rutas sin navegación verificada. |
| RF-07 Temporadas | 0.1 modelo, 0.5 uso | Validar [ciclo estacional](SEASON_SYSTEM.md) y comprobar que un wipe deja intactos PvE y PvP permanente. |
| RF-08 Avanzado | Posterior | Evaluar Kappa, historia sin spoilers, prestigio, Lightkeeper, comerciantes, refugio, llaves y Gunsmith con fuentes verificadas. No revelar capítulos no seleccionados. |
| RF-09 Sin conexión | 0.1 núcleo, 0.6 respaldo | Migrar SQLite, buscar con FTS5, reabrir detalle guardado y recuperar la versión anterior ante descarga inválida. Después, validar importación JSON antes de aplicar y comprobar ida y vuelta. |
| RF-10 Modo Raid | 0.3 | Alternar mapa y checklist con controles grandes y movimiento reducido. Recuperar selección al volver del fondo. Mantener pantalla encendida solo a petición. |

## Restricciones comunes

- TypeScript estricto. Lógica de negocio comprobable sin red ni React Native. Validar datos externos en el adaptador.
- Persistencia local separada por dominio. La ruta de lectura de misiones no exige conexión tras sincronizar.
- Validar lint, tipos, pruebas, compilación y recorrido Android antes de declarar completa la entrega. Aplican [seguridad](SECURITY.md) y [metas de rendimiento](PERFORMANCE.md).
