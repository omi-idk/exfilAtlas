# Decisiones · 2026-12-23 (México)

1. Conservar el origen omi-idk/exfilAtlas y usar exfil-atlas como directorio y slug. El nombre de paquete Android community.exfilatlas.mobile queda provisional hasta confirmar el identificador público.
2. Adoptar Expo SDK 58 según expo-template-default y bundledNativeModules de Expo 58.1.5. Referencias [SDK](https://docs.expo.dev/versions/latest/) y [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/). Mantener dependencias nativas alineadas con el SDK. Postergar gestos, animaciones avanzadas e imágenes hasta necesitarlos.
3. Sincronización manual por modalidad. Evita descargas inesperadas y permite arrancar sin red. La primera descarga sí requiere conexión. No distribuir una copia de datos sin resolver licencias.
4. Separar datos personales mediante tablas independientes y escrituras acotadas. Sin progreso ni cuentas en v0.1.0. El idioma y la selección de búsqueda son temporales.
5. Antes de publicar, acordar licencia del código propio, revisar condiciones de datos y fuentes tipográficas, verificar en dispositivo y ejecutar auditoría de dependencias. Sin decisión unilateral de licencia.
