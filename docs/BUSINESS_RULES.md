# Reglas de negocio

Cada regla incluye una prueba de aceptación. La fase indica cuándo debe cumplirse, sin implicar que la prueba ya se ejecutó.

| ID | Fase | Invariante y caso límite |
|---|---|---|
| RN-01 | 0.2 | El progreso pertenece al perfil. Completar una misión en A deja B intacto. |
| RN-02 | 0.5 | Al reiniciar un ciclo estacional, conservar perfiles permanentes y el historial anterior. |
| RN-03 | 0.1 en adelante | Sincronizar reemplaza datos de referencia únicamente. Comprobar que ningún perfil cambia. |
| RN-04 | 0.1 | Usar ID estable del proveedor dentro del modo. Cambiar traducción no crea otra misión. |
| RN-05 | 0.1 detalle, 0.2 evaluación | Una lealtad desconocida no equivale a lealtad insuficiente. En AND un falso basta para bloquear. En OR basta una rama cierta para satisfacer. En casos indeterminados mostrar sin verificar. |
| RN-06 | Transversal | Diferenciar verificado, preliminar, desactualizado y desconocido. Registrar procedencia y vigencia. Una descarga reciente no verifica la regla del juego. |
| RN-07 | 0.4 | Asignar cada unidad consumible una vez. Reservar primero las necesarias con Found in Raid (FIR). Dos necesidades de una unidad y una unidad válida disponible dejan una pendiente. |
| RN-08 | 0.4 | Toda sugerencia cita objetivos y cantidades. Cuando falte cobertura, indicar información insuficiente antes de recomendar descartar. |
| RN-09 | 0.3 | Validar modalidad, temporada y condiciones de extracción. Una salida catalogada sin condición comprobada sigue sin confirmar. |
| RN-10 | 0.4 | Cada precio mantiene moneda, modalidad y fecha de actualización. No sumar monedas distintas. |
| RN-11 | 0.1 | Un error de red no altera datos personales. Tras interrumpir una descarga debe poder consultarse la copia válida previa. |
| RN-12 | 0.2 | Conservar registros históricos al cambiar requisitos. Señalar identificadores huérfanos y conflictos de migración antes de reasignar. |
| RN-13 | 0.2 | Permitir deshacer cambios manuales. Al revertir una finalización restaurar el estado registrado anteriormente. |
| RN-14 | Transversal | Un catálogo ausente no justifica ejemplos ficticios. Distinguir falta de sincronización, error de actualización y búsqueda sin resultados. |

Una misión disponible requiere aceptación manual para pasar a activa. Cumplir todos los objetivos no registra por sí solo la entrega de la misión.
