# Desarrollo de Endpoints REST con Validación y Manejo de Errores

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los endpoints deben validar la entrada y manejar los errores de manera centralizada. El sistema debe ser capaz de manejar casos borde como productos con nombre duplicado o precios negativos.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición del Modelo de Datos

**Objetivo:** Definir la estructura de datos para los productos y establecer las validaciones básicas.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Conservar la documentación como contrato de Product: campos, obligatoriedad, valores permitidos e invariantes.
- Implementar ProductValidator en app como única autoridad de validación y normalización; el resto del sistema debe consumirlo mediante ProductValidatorPort.
- Derivar pruebas Jest de los casos de aceptación para comprobar tanto entradas válidas como errores por campo, sin convertir esas pruebas en piezas.

**Entregable:** Modelo de producto documentado y reglas de validación convertidas en un validador ejecutable y verificable.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo representar los datos en el servidor.
- Piensa en las validaciones que necesitas para asegurar la integridad de los datos.

</details>

### Fase 2: Implementación de Endpoints REST

**Objetivo:** Implementar los endpoints REST para crear, leer, actualizar y eliminar productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Cada endpoint debe aplicar las validaciones definidas en la fase anterior.
- Implementar un manejo centralizado de errores para los endpoints.

**Entregable:** Endpoints REST funcionales con validación de entrada y manejo de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo estructurar tus endpoints para que sean intuitivos y fáciles de usar.
- Piensa en cómo manejar los errores de manera que el usuario reciba información útil.

</details>

### Fase 3: Pruebas Unitarias y de Integración

**Objetivo:** Escribir pruebas unitarias y de integración para asegurar la funcionalidad y la robustez del sistema.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Escribir pruebas unitarias para cada pieza y pruebas de integración de los endpoints Express junto con su middleware de errores.
- Implementar ProductErrorMapper como única autoridad de traducción de errores a estado y cuerpo HTTP; controladores y middleware solo deben delegar en él.
- Cubrir validación, JSON malformado, SKU duplicado, producto inexistente y fallo inesperado, comprobando que una respuesta 500 no exponga mensajes internos ni stack traces.
- Mantener trazabilidad entre las pruebas Jest y los casos de aceptación, sin crear piezas cuyo único propósito sea contener pruebas.

**Entregable:** Suite Jest unitaria y de integración, respaldada por un mapeador centralizado que hace consistentes y seguros los errores HTTP del catálogo.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo escribir pruebas que cubran tanto los casos de éxito como los casos de error.
- Piensa en cómo asegurar que las validaciones y el manejo de errores funcionen como se espera.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es un endpoint REST y cuál es su propósito en este sistema?
- **paraQueSirve**: ¿Para qué sirven las validaciones en los endpoints REST?
- **comoSeUsa**: ¿Cómo se usan las pruebas unitarias y de integración para asegurar la funcionalidad del sistema?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al implementar endpoints REST y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica el diseño de un sistema de endpoints REST con validación y manejo de errores?

## Criterios de Evaluacion

- Definición del modelo de datos y las reglas de validación.
- Implementación de endpoints REST con validación de entrada y manejo de errores.
- Escritura de pruebas unitarias y de integración para asegurar la funcionalidad y la robustez del sistema.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición del Modelo de Datos | Diseño del modelo e invariantes de validación | `src/core/validation/ProductValidator.ts:ProductValidator` | El modelo documenta id, sku, name, description, price, stock, createdAt y updatedAt, distinguiendo los campos obligatorios de los opcionales.; ProductValidator acepta y normaliza altas válidas, valida actualizaciones parciales e identificadores, y rechaza precios negativos, stock no entero, SKU ausente y actualizaciones vacías.; Los errores de validación identifican el campo inválido y las pruebas de aceptación de la fase se ejecutan con Jest. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de Endpoints REST | Orquestación de casos de uso y reglas de catálogo | `src/core/services/ProductService.ts:ProductService` | Los endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id delegan en ProductCatalogPort y producen las respuestas 201, 200 o 204 correspondientes.; La validación y las reglas de existencia y unicidad impiden escrituras inválidas; los errores se propagan al manejador de Express para su traducción centralizada.; InMemoryProductRepository implementa el almacenamiento sin incorporar reglas de negocio y cada instancia comienza con un almacén independiente. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Endpoints REST | Implementación de un adaptador de persistencia detrás de un puerto | `src/adapters/outbound/persistence/InMemoryProductRepository.ts:InMemoryProductRepository` | Los endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id delegan en ProductCatalogPort y producen las respuestas 201, 200 o 204 correspondientes.; La validación y las reglas de existencia y unicidad impiden escrituras inválidas; los errores se propagan al manejador de Express para su traducción centralizada.; InMemoryProductRepository implementa el almacenamiento sin incorporar reglas de negocio y cada instancia comienza con un almacén independiente. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Endpoints REST | Diseño de endpoints REST y delegación de errores | `src/adapters/inbound/catalog/ProductController.ts:ProductController` | Los endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id delegan en ProductCatalogPort y producen las respuestas 201, 200 o 204 correspondientes.; La validación y las reglas de existencia y unicidad impiden escrituras inválidas; los errores se propagan al manejador de Express para su traducción centralizada.; InMemoryProductRepository implementa el almacenamiento sin incorporar reglas de negocio y cada instancia comienza con un almacén independiente. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas Unitarias y de Integración | Mapeo centralizado y seguro de errores a respuestas HTTP | `src/core/errors/ProductErrorMapper.ts:ProductErrorMapper` | La suite Jest incluye pruebas unitarias de las piezas y pruebas de integración de los endpoints y del middleware de errores.; Los errores de validación, JSON malformado, producto inexistente y SKU duplicado producen respuestas HTTP 400, 404 o 409 con un cuerpo uniforme.; Un error inesperado produce 500 con un mensaje genérico y no revela detalles internos ni stack traces. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
