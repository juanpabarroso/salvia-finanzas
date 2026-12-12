# Registro de cierre integral de inteligencias

## 2026-12-12
- Base revisada: 430e41d; anteriores 2673ab4 y b455ebf.
- CI técnica 48927977322, job 150483015140: unitarias/estáticas superadas; navegador falla en línea 64, columna 129 (false !== true). La ejecución alcanzó las comprobaciones de cuenta, ingreso, gasto e inversión anteriores a esa línea.
- Causa comprobada en navigation-v06.js: planning abre planning-hub; planning-detail abre planning. La prueba esperaba directamente planning.
- Corrección b00a71876cb9a7b705ddcc72cb3bcf0cb3717f54: comprobar hub, título y abrir plan mediante botón real; conservar comprobaciones posteriores.
- Aceptación financiera anterior: ejecución 48927977351 superada según registro previo; pendiente nueva verificación. CI del nuevo commit y producción pendientes.
- Siguiente paso: verificar CI del último HEAD, corregir siguiente fallo sin eliminar aserciones; comprobar restauración y móvil.

## Puertas de aceptación pendientes (no certificadas)
- Inventario de inteligencias y contratos: identificar implementación, entradas, procedencia, fechas, completitud, salidas y consumidor por módulo; probar conciliación y no duplicidad.
- Predicción y escenarios: pruebas retrospectivas con corte temporal, comparación con referencia, incertidumbre y casos sin historial; documentar métricas observadas.
- Agentes y asesoramiento: distinguir reglas de modelos, trazabilidad de recomendaciones, abstención con datos insuficientes, pruebas de orquestación y errores.
- Seguridad: minimización, privacidad, inyección, configuración autorizada y límites de coste; no llamar proveedores de pago para validar.
- Cierre: unitarias, integración, escritorio/móvil, restauración, extremos y despliegue del mismo código verificados. No declarar cierre por CI parcial.

Solo datos sintéticos; sin datos personales ni nuevos servicios.
