# Rendimiento en Android

Metas iniciales pendientes de validación física. No hay dispositivo de referencia medido. Los tiempos de la máquina de desarrollo no acreditan estas metas.

| Operación | Meta | Instrumentación propuesta |
|---|---|---|
| Arranque en frío | < 2 s | Macrobenchmark, proceso detenido hasta primera pantalla interactiva |
| Búsqueda local | < 100 ms | Desde cambio del texto hasta resultados visibles, incluido cualquier retardo intencional |
| Detalle guardado | < 300 ms | Desde toque en fila hasta objetivos visibles en modo avión |
| Navegación | 60 FPS | FrameTimingMetric y Perfetto durante scroll, filtros y navegación a detalle |
| APK inicial | ≈ 80 MB o menos | Tamaño del APK de producción, indicando ABI y estrategia de compresión |

## Protocolo reproducible

1. Registrar fabricante, modelo, SoC, RAM, Android, frecuencia de pantalla, batería, estado térmico, commit, ABI y tamaño del catálogo por modalidad. Usar una compilación de producción sin depurador en dispositivo físico de gama media.
2. Sincronizar una vez. Medir por separado el primer inicio vacío y el reinicio con datos. Desactivar la red para búsqueda y lectura. Repetir cada caso al menos 30 veces y guardar mediana, p95 y trazas de los peores casos. Usar p95 para evaluar las tres metas de latencia.
3. Incluir una consulta frecuente, otra con acentos, Private Club y una sin coincidencias. Desplazarse por el catálogo durante 60 s y registrar cuadros lentos. Verificar que la lista virtualiza filas.
4. Comparar memoria PSS con `adb shell dumpsys meminfo` antes y después de 20 aperturas. Contrastar consumo durante 30 minutos de consulta e inactividad con brillo fijo y Battery Historian o Perfetto. Registrar solicitudes inesperadas en reposo y crecimiento sostenido de memoria antes de fijar presupuestos adicionales.
