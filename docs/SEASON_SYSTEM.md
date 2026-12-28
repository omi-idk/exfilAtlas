# Temporadas

## Alcance de Foundation

El modelo de dominio distingue `regular` (PvP Zone), `pve` (PvE Zone) y `pvp-season` (PvP Season). Los perfiles permanentes llevan `seasonId: null`. El perfil estacional exige un identificador. La temporada tiene ID y fechas de inicio y fin que pueden faltar. No deducir una temporada activa de la mera existencia del catálogo estacional.

La referencia inicial menciona UNTAR Control y 1.4.0.0. Durante la revisión de [fuentes](DATA_SOURCES.md) no se verificaron sus reglas oficiales. La aplicación no debe suplir ese vacío con valores de otra temporada.

## Diseño previsto para v0.5.0

```mermaid
flowchart LR
  A[Datos externos] --> B{ID y vigencia verificables}
  B -->|No| C[Sin verificar]
  B -->|Sí| D[Versión de temporada]
  D --> E[Reglas globales]
  D --> F[Registro personal por perfil y ciclo]
  F --> G[Historial tras wipe]
  F --> H[Recompensas persistentes verificadas]
```

- Definir intervalos con zona horaria explícita. Si falta un límite necesario para decidir vigencia, mantener el resultado indeterminado.
- Identificar cada ciclo por temporada e ID de reinicio. Un cambio de catálogo por sí solo nunca inicia un wipe. Archivar el ciclo anterior en una transacción sin alterar los modos permanentes.
- Separar reglas temporales, eventos, restricciones del mercado y extracciones condicionadas de los modificadores personales, ligas y Battle Pass. El simulador deberá explicar versión, prioridades y origen de cada efecto, sin escribir progreso.
- Exigir referencia oficial, fecha, versión y alcance para activar una regla. Mantener hipótesis preliminares fuera de cálculos. Las recompensas solo se trasladan con evidencia de persistencia. El progreso global sin fuente fiable debe quedar desconocido.

Probar transiciones entre dos temporadas, dos ciclos de una misma temporada, fechas parciales, actualizaciones repetidas y reglas contradictorias.
