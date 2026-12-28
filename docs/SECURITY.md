# Privacidad y seguridad

## Límites de confianza

- El teléfono es el único lugar de almacenamiento personal previsto. No enviar búsquedas, perfiles ni avances al proveedor de catálogos. El servidor puede observar la IP, modalidad e idioma solicitados. Abrir una fuente externa expone al usuario a las políticas del sitio.
- El cliente debe funcionar sin autenticación, publicidad ni telemetría obligatoria. No solicitar credenciales del launcher. Excluir capturas automáticas, OCR continuo, memoria o tráfico del juego, DLL, automatización de entradas, overlays, extracción de recursos y procesos auxiliares de PC.
- Tratar datos JSON como entrada externa. Usar HTTPS, validar esquema e identificadores antes de escribir, parametrizar SQL y aislar el lenguaje de búsqueda FTS. Rechazar enlaces ejecutables y esquemas locales. El fallo debe conservar el último catálogo válido.
- SQLite local no garantiza cifrado propio. Revisar copias automáticas de Android y transferencia entre dispositivos antes de guardar datos personales reales. Evitar registros con contenido de perfil.
- Para respaldos futuros, exigir selección explícita de archivo, límites de tamaño, esquema versionado y restauración transaccional. No seguir enlaces ni ejecutar contenido del respaldo.

## Antes de distribuir

Revisar permisos del manifiesto de producción, política de copias, dependencias transitivas, tráfico saliente y avisos de licencias. Probar entradas truncadas, URLs maliciosas y pérdida de conexión. Mantener claves de firma y secretos fuera de Git. No subir paquetes ni activar integraciones externas sin autorización del propietario.
