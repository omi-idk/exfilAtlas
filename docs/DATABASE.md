# atlas.db · versión 1

SQLite en almacenamiento de la app. Activar WAL y claves externas al abrir. La inicialización migra desde user_version 0 en una transacción y rechaza versiones desconocidas. No borrar la base para resolver una incompatibilidad.

```mermaid
erDiagram
  seasons o|--o{ profiles : contextualiza
  profiles ||--o{ loyalty : registra
  snapshots ||--o{ tasks : contiene
  tasks ||--|| names : rowid
```

- seasons guarda id y fechas opcionales. El CHECK de profiles exige temporada solo en pvp-season, facción válida y nivel positivo. loyalty usa el par perfil y comerciante. Tablas reservadas para los modelos de Foundation, sin edición de perfiles en esta fase.
- snapshots guarda modalidad, fecha local ISO de sincronización y revisión incremental. No equivale a fecha de publicación del proveedor.
- tasks usa unicidad por modalidad e ID externo. El rowid explícito enlaza con names, índice FTS5 unicode61 sin diacríticos. Buscar prefijos unidos por AND, sin aceptar sintaxis FTS proporcionada por el usuario.
- La sustitución exclusiva borra índice y filas de una modalidad, inserta la nueva copia y actualiza la revisión. Una excepción revierte el conjunto. El rechazo de listas vacías se hace antes de escribir. No se archivan revisiones previas exitosas.

Antes de registrar progreso se requiere una migración que conserve la referencia al ID estable y la versión de requisitos aunque la misión desaparezca. Un cambio de temporada nunca debe ejecutar borrados en perfiles.
