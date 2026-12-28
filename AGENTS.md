# Exfil Atlas · instrucciones de trabajo

Alcance actual v0.1.0. Leer docs/PROGRESS.md y docs/BUSINESS_RULES.md antes de editar.
Dividir por archivos y comunicar interfaces al inicio. Un solo autor por archivo en cada tarea.
Cada agente entrega evidencia, comandos y limitaciones. Registrar decisiones en español.

| Rol | Responsabilidad | Archivos propios |
|---|---|---|
| Orchestrator | Ordenar tareas, acordar contratos, revisar diferencias, ejecutar controles e integrar | README.md, AGENTS.md, docs/PROGRESS.md, apps/mobile/package* |
| Software Architect | Límites, migraciones reversibles o recuperables y decisiones | docs/ARCHITECTURE.md, docs/DECISIONS.md, docs/DATABASE.md, src/database.ts |
| Product & Requirements Engineer | Alcance, aceptación y trazabilidad | docs/PRODUCT_REQUIREMENTS.md, docs/SOFTWARE_REQUIREMENTS.md, docs/BUSINESS_RULES.md, docs/ROADMAP.md |
| UI/UX Engineer | Tokens, traducciones y accesibilidad | src/ui.tsx, src/i18n.ts, docs/DESIGN_SYSTEM.md |
| React Native Engineer | Navegación, estado y presentación | app/, app.json, src/catalog.ts |
| Data Integration Engineer | Contratos, licencias y fallos de origen | src/api.ts, docs/DATA_SOURCES.md, docs/API_CONTRACTS.md |
| Domain Logic Engineer | Invariantes independientes de React | src/domain.ts, docs/SEASON_SYSTEM.md |
| QA & Performance Engineer | Regresiones, privacidad y medición en hardware | tests/, src/*.test.*, .github/workflows/, docs/TESTING.md, docs/PERFORMANCE.md, docs/SECURITY.md |

Rutas de código relativas a apps/mobile. No publicar ni firmar sin autorización.
No incluir credenciales, recursos sin permiso ni datos de prueba en producción.
Consultar /endpoints antes de modificar adaptadores. Separar ausencia de incumplimiento.
No inferir progreso ni reglas estacionales. Conservar la copia local si falla la red.
Ejecutar los controles de README y documentar lo que falte antes de cerrar una entrega.
