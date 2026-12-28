# Arquitectura de la primera entrega

Una aplicación Expo con módulos TypeScript locales. Extraer paquetes al existir un segundo consumidor o un motor independiente. Las pantallas reciben datos del caso de uso, sin consultar HTTP directamente.

```mermaid
flowchart TD
  R[Expo Router y pantallas] --> C[catalog.ts]
  C --> Z[Zustand · selección temporal]
  C --> Q[TanStack Query · lecturas y sincronización]
  Q --> A[api.ts · Zod]
  A --> T[JSON Tarkov.dev]
  Q --> B[database.ts · Expo SQLite]
  B --> F[FTS5]
  A -. tipos .-> D[domain.ts]
  B -. tipos .-> D
```

La primera consulta siempre es local. Una acción explícita descarga la modalidad seleccionada. La mutación identifica la modalidad al iniciar y solo invalida sus consultas tras confirmar la transacción. No hay sondeo ni reintento automático. Las consultas locales se ejecutan aunque Android informe que no hay conexión.

El catálogo normalizado completo se carga en memoria por modalidad consultada. FTS devuelve identificadores y las pantallas aplican filtros sobre esa selección. Vigilar memoria, costo de traducciones y latencia al crecer los catálogos. Antes de incorporar objetos medir paginación y separar índices de detalle.
