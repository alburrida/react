# Arquitectura final - Práctica 4

## Introducción

En esta práctica se ha trabajado con TypeScript y React aplicando tipado estricto, modelado del dominio, genéricos, uniones discriminadas, tipos de utilidad y comprobación exhaustiva.

## Uso de genéricos

Uno de los elementos más importantes ha sido el uso de genéricos. En el módulo 2 se aplicaron en la interfaz `RespuestaAPI<T>` y en el método `obtenerRecurso<T>`, lo que permitió reutilizar la misma estructura de respuesta para distintos recursos sin perder seguridad de tipos.

En el módulo 3 se ha implementado un componente `DataTable<T>`, capaz de renderizar tablas para cualquier entidad que tenga una clave identificadora. Esto evita duplicar componentes para cada tipo de dato y mantiene un contrato estricto entre los datos y las columnas.

## Uso de uniones discriminadas

En el módulo 2 se creó la unión discriminada `EstadoMatricula`, formada por tres estados posibles:
- `ACTIVA`
- `SUSPENDIDA`
- `FINALIZADA`

La propiedad `tipo` actúa como discriminante y permite que TypeScript estreche automáticamente el tipo en cada rama del `switch`. Esto evita errores al acceder a propiedades que solo existen en un estado concreto.

## Uso del tipo `never` y análisis exhaustivo

La función `generarReporte` fue mejorada para incluir análisis exhaustivo con `never`. Esto garantiza que, si en el futuro se añade un nuevo estado a `EstadoMatricula`, TypeScript obligará a actualizar la función.

Este patrón mejora la escalabilidad del código y evita fallos silenciosos cuando el dominio evoluciona.

## Uso de tipos de utilidad

En el proyecto React se ha utilizado `Partial<T>` para gestionar el estado temporal de edición de una fila. Esto tiene sentido porque, mientras el usuario edita un formulario, puede no haber completado todavía todos los campos.

El uso de `Partial<Estudiante>` permite representar de forma segura ese estado incompleto sin romper el tipado del modelo principal.

## Integración con librerías externas

Se ha integrado la librería `date-fns` para calcular diferencias entre fechas. La función `calcularDiferenciaDias(fechaInicio, fechaFin)` recibe dos objetos `Date` y devuelve un `number`, manteniendo tipos estrictos de entrada y salida.

Esto demuestra cómo incorporar librerías externas sin perder control sobre los contratos del sistema.

## Ventajas frente a JavaScript estándar

Si este proyecto se hubiera desarrollado solo con JavaScript, existirían más riesgos de:
- acceder a propiedades inexistentes,
- pasar tipos incorrectos a funciones,
- olvidar casos en estructuras condicionales,
- y generar errores en tiempo de ejecución difíciles de detectar.

Con TypeScript, gran parte de esos problemas se detectan durante el desarrollo.

La validación del proyecto se ha realizado en dos niveles:
1. Comprobación estática con `npx tsc --noEmit`, verificando que no existen errores de tipado.
2. Comprobación funcional mediante ejecución del proyecto:
   - En el módulo 2, verificando la salida correcta de reportes, respuestas tipadas y control de errores.
   - En el módulo 3, verificando el renderizado del componente `DataTable<T>`, la edición de filas con `Partial<T>` y el cálculo de diferencias de fechas mediante `date-fns`.