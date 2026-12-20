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

## 2026-12-12 — restauración y navegación posterior
- HEAD revisado: 59450a1; corrección de contrato de inversiones 14f615a. CI financiera 48944372288: success. CI técnica 48944372300, job 150536609992: unitarias/estáticas success; navegador failure, línea 64:2307, enlace settings invisible después de restaurar.
- La ejecución alcanzó las aserciones de igualdad de salario, movimientos e inversiones restaurados; no certifica ambos tamaños de pantalla ni reset.
- Corrección 2408b5fa9a07e7aa371df0bbf48bdd2f5c08efd8: comprobar ruta activa tras recarga; abrir menú móvil solo si está cerrado y el enlace no es visible; mantener aserciones de restauración y reset, añadir aserción de ruta activa. Hipótesis pendiente de CI.
- Siguiente paso: verificar CI del nuevo HEAD, identificar viewport y estado de navegación si persiste fallo; después validar contratos restantes e inventario de agentes. Producción no verificada.

## 2026-12-12 — evaluación predictiva comparativa
- Base 9e122c9: CI 48971730743 y 48971730799 completadas con success, consultadas de nuevo.
- 27da9fe: comparación retrospectiva de mediana con último mes observado, MAE de referencia; sin cambiar predicción ni afirmar calibración.
- 81fe1eb: pruebas sintéticas de tendencia creciente, aislamiento del objetivo futuro y abstención ante huecos. Resultados esperados (no medidos): MAE mediana 250, referencia 100, cobertura 0%. CI nueva consultada: [{"id":48994878169,"status":"in_progress","conclusion":null},{"id":48994878207,"status":"in_progress","conclusion":null}].
- Limitaciones: clasificación histórica con estado actual, completitud no acreditada, intervalos descriptivos. Siguiente: verificar CI, reforzar procedencia temporal y completitud, auditar consumidores y agentes; producción pendiente. Sin datos personales ni proveedores nuevos.

## 2026-12-12 — contrato explícito de calidad predictiva
- HEAD anterior 3147bfb; CI técnica 48994900882 success, consultada. Revisados motor y pruebas.
- aae61d4: contrato de procedencia current_snapshot, completitud no verificada y calibración no elegible; no cambia escenarios ni afirma disponer de historial versionado.
- fe676ef: aserciones sintéticas de calidad, historial vacío y abstención de certificación. CI nueva solicitada por push; resultado aún no acreditado.
- Siguiente: verificar CI, localizar consumidores de savingsForecast y fuentes de clasificación; diseñar evidencia temporal sin inferir completitud de actividad. No se certifica ausencia de fuga por revisiones ni producción. Sin datos personales ni proveedores nuevos.

## 2026-12-15 — consumidor de escenarios
- CI anterior 49031113999: success, verificada.
- 1ad4b03: analytics-v08.js muestra completitud no verificada, procedencia de clasificación actual y ausencia de calibración acreditada; fallback conservador si falta el contrato. No altera cálculos.
- CI del cambio consultada: []. Pruebas nuevas de navegador y producción pendientes; no se certifica cierre.
- Siguiente: prueba de integración del aviso con escenarios y contrato ausente, verificar CI y otros consumidores. Sin datos personales ni nuevos proveedores.

## 2026-12-17 — integración de avisos predictivos
- Base e096e11: CI técnica 49484506256 success, consultada. Comparación con despliegue previamente identificado 9582c8f: main 42 commits por delante, 12 archivos modificados o añadidos.
- 95fa4253f4fc8ea847aca1b0a47d9481fe834867: añade pruebas del consumidor real de escenarios en escritorio y móvil con contrato sintético explícito, ausente e historial insuficiente; conserva pruebas existentes y restaura el motor original. No prueba calibración ni integración real del motor con el consumidor.
- CI del nuevo commit consultada: [{"id":50094451444,"status":"queued","conclusion":null},{"id":50094451407,"status":"queued","conclusion":null}]. No se acredita ejecución satisfactoria todavía.
- Siguiente: verificar CI, corregir cualquier regresión, probar contrato real extremo a extremo y revisar causa de divergencia de producción. Sin datos personales ni nuevos proveedores.

## 2026-12-17 — corrección de regresión de prueba predictiva
- CI 50094451444: aceptación financiera y navegador success; CI 50094451407: unitarias/estáticas success, navegador failure. Job 154449146240: Periodo inválido en analysis-engine-v01.js, invocado desde browser-smoke.mjs línea 67.
- 41ae1e00c0b16ab25888af954e8cf8ca7ca302a8: fixture pasa end YYYY-MM y count 6 junto a today, conforme al contrato analyze; conserva todas las aserciones. No modifica motor ni datos persistidos.
- CI del cambio consultada: [{"id":50107126283,"status":"queued","conclusion":null}]. Pendiente confirmar ejecución satisfactoria, revisar siguientes fallos y probar integración sin mocks. Producción no verificada en esta ejecución. Sin datos personales ni proveedores nuevos.

## 2026-12-17 — coherencia temporal del consumidor y prueba real
- HEAD previo 2b6cd68; CI 50107126283 job 154494006107 completada success (unitarias/estáticas y navegador escritorio/móvil).
- e0693f7734aa40bf1076fd7f33f09879af29400a: categorías del análisis usan el resultado del motor con corte temporal; fallback excluye movimientos posteriores a hoy. Antes podían incluir gastos futuros ausentes del total.
- 0cfef58f94a5b766234388c7ef7491147bb766af: prueba navegador con motor real y datos sintéticos en frontera de lectura del store, sin persistir fixture; mediana esperada 200, avisos de calidad y exclusión de categoría futura. CI 50119755463 queued; resultados nuevos no acreditados.
- Vercel producción consultada: READY, SHA 9582c8f13c6c6c3bfcf635a2a9b0c715e3fe206e, sigue divergente. No se fuerza despliegue.
- Siguiente: verificar CI nueva y corregir regresiones, revisar contratos de datos y agentes. Sin datos personales ni nuevos proveedores.

## 2026-12-17 — corte temporal de Mi Economía
- HEAD previo 6a5e13f: CI 50119800199 success, consultada.
- 264a5194744ca4622d708bc94ffa18e7d6116ee2: saldo disponible y resultado mensual excluyen movimientos posteriores a hoy y fechas sin formato ISO; conserva normalización existente.
- 2b058c46653aba726838c8bff480a589c7e3cc69: prueba sintética de navegador compara ambos indicadores con y sin gasto futuro, restaura lectura del store y no persiste fixture. CI consultada: [{"id":50177933100,"status":"in_progress","conclusion":null},{"id":50177933086,"status":"in_progress","conclusion":null}]. No se acredita éxito hasta finalizar.
- Pendiente: verificar CI, unificar próximos pagos con conciliación del motor, validar contratos restantes y agentes. Búsqueda pública sin resultados; producción no verificada en esta ejecución. Sin datos personales ni nuevos proveedores.

## 2026-12-19 — conciliación de próximos pagos
- Base 0ada698, CI 50177957966 success; producción READY 9582c8f, divergente.
- 0b39b4d: dashboard consume forecastMonth para obligaciones pendientes dentro de 30 días y gastos registrados posteriores a hoy; elimina expansión independiente y aclara exclusiones. Sin migraciones ni datos personales.
- CI del cambio consultada: []. No se acredita validación nueva.
- Pendiente: pruebas sintéticas de pago parcial, supresión, deuda no automatizada, fechas límite y movimiento futuro vinculado; revisar casos de conciliación entre meses y disponibilidad de datos. No promover producción sin validación.

## 2026-12-20 — pruebas funcionales de próximos pagos
- Base 0e2d76b: CI 50567339918 y 50567339904 success, verificadas. Producción READY 9582c8f, divergente.
- 564c9e78c0a268bbd9edb6707a8a6edcf0540138: prueba navegador real en ambos viewports, fixture sintético no persistido; pago puntual parcialmente vinculado futuro (100), supresión (0), límite inclusivo 30 días y exclusión de hoy y día 31 (90), deuda desactivada (sin datos). Resultados esperados, no certificados.
- CI consultada: [{"id":50593558191,"status":"in_progress","conclusion":null}]. Pendiente confirmar ejecución, cubrir pagos parciales ya contabilizados y conciliación entre meses; revisar divergencia de producción y agentes. Sin datos personales ni nuevos proveedores.

## 2026-12-20 — pagos contabilizados y cambio de mes
- Base b2d236d; CI 50593558191 job 156112523105 success, incluidas unitarias/estáticas y navegador escritorio/móvil. Producción READY 9582c8f, divergente.
- 80493726cb9d0c50203802388e521b0996f94fc8: añade pruebas sintéticas de pago parcial contabilizado hoy (pendiente esperado 60 de 100) y vencimiento el primer día del mes siguiente (125 si dentro de 30 días, 0 si fuera). Conserva pruebas anteriores; no modifica motor ni persiste fixtures.
- CI consultada: [{"id":50604517204,"status":"queued","conclusion":null},{"id":50604517233,"status":"queued","conclusion":null}]. No se certifican nuevas pruebas hasta resultado satisfactorio.
- Siguiente: verificar CI y corregir regresiones; investigar integración Git/Vercel y contratos de agentes. Sin datos personales ni nuevos proveedores.

## 2026-12-20 — validación de conciliación y diagnóstico de despliegue
- HEAD revisado 10fe144; CI 50604517204 job 156146726636 success (unitarias/estáticas y navegador escritorio/móvil); CI 50604517233 jobs 156146726663 y 156146726900 success (núcleo financiero, puente patrimonio y navegador). Se acreditan los escenarios añadidos en 8049372, no el cierre integral.
- Vercel: producción READY 9582c8f; get_project no devuelve link y el contexto Git del equipo Hobby solo enumera PadelDNA como proyecto enlazado. Evidencia compatible con conexión Git ausente para Salvia, no prueba definitiva de la causa histórica. No se modifican conexiones ni se fuerza producción.
- Siguiente: verificar enlace Git de Salvia en configuración del proyecto y restablecerlo si procede con permisos autorizados; continuar auditoría de contratos y agentes sin esperar a producción. Sin datos personales ni nuevos proveedores.
