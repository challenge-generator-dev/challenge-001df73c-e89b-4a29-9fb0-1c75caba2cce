# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Desarrollo de Endpoints REST con Validación y Manejo de Errores**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera con núcleo de dominio, puertos, casos de uso y adaptadores de entrada y salida; composición de dependencias en el borde de la aplicación |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- ts-node 10.9.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición del Modelo de Datos**: Modelo de producto documentado y reglas de validación convertidas en un validador ejecutable y verificable.
- **Fase 2 — Implementación de Endpoints REST**: Endpoints REST funcionales con validación de entrada y manejo de errores.
- **Fase 3 — Pruebas Unitarias y de Integración**: Suite Jest unitaria y de integración, respaldada por un mapeador centralizado que hace consistentes y seguros los errores HTTP del catálogo.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/core/validation/ProductValidator.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/core/services/ProductService.ts` — La pieza p2 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/adapters/outbound/persistence/InMemoryProductRepository.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/adapters/inbound/catalog/ProductController.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/core/errors/ProductErrorMapper.ts` — La pieza p5 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición del Modelo de Datos | Diseño del modelo e invariantes de validación | `src/core/validation/ProductValidator.ts:ProductValidator` | El modelo documenta id, sku, name, description, price, stock, createdAt y updatedAt, distinguiendo los campos obligatorios de los opcionales.; ProductValidator acepta y normaliza altas válidas, valida actualizaciones parciales e identificadores, y rechaza precios negativos, stock no entero, SKU ausente y actualizaciones vacías.; Los errores de validación identifican el campo inválido y las pruebas de aceptación de la fase se ejecutan con Jest. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de Endpoints REST | Orquestación de casos de uso y reglas de catálogo | `src/core/services/ProductService.ts:ProductService` | Los endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id delegan en ProductCatalogPort y producen las respuestas 201, 200 o 204 correspondientes.; La validación y las reglas de existencia y unicidad impiden escrituras inválidas; los errores se propagan al manejador de Express para su traducción centralizada.; InMemoryProductRepository implementa el almacenamiento sin incorporar reglas de negocio y cada instancia comienza con un almacén independiente. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Endpoints REST | Implementación de un adaptador de persistencia detrás de un puerto | `src/adapters/outbound/persistence/InMemoryProductRepository.ts:InMemoryProductRepository` | Los endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id delegan en ProductCatalogPort y producen las respuestas 201, 200 o 204 correspondientes.; La validación y las reglas de existencia y unicidad impiden escrituras inválidas; los errores se propagan al manejador de Express para su traducción centralizada.; InMemoryProductRepository implementa el almacenamiento sin incorporar reglas de negocio y cada instancia comienza con un almacén independiente. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Endpoints REST | Diseño de endpoints REST y delegación de errores | `src/adapters/inbound/catalog/ProductController.ts:ProductController` | Los endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id delegan en ProductCatalogPort y producen las respuestas 201, 200 o 204 correspondientes.; La validación y las reglas de existencia y unicidad impiden escrituras inválidas; los errores se propagan al manejador de Express para su traducción centralizada.; InMemoryProductRepository implementa el almacenamiento sin incorporar reglas de negocio y cada instancia comienza con un almacén independiente. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas Unitarias y de Integración | Mapeo centralizado y seguro de errores a respuestas HTTP | `src/core/errors/ProductErrorMapper.ts:ProductErrorMapper` | La suite Jest incluye pruebas unitarias de las piezas y pruebas de integración de los endpoints y del middleware de errores.; Los errores de validación, JSON malformado, producto inexistente y SKU duplicado producen respuestas HTTP 400, 404 o 409 con un cuerpo uniforme.; Un error inesperado produce 500 con un mensaje genérico y no revela detalles internos ni stack traces. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (28)

- `package.json`
- `tsconfig.json`
- `src/core/models/Product.ts`
- `src/core/models/Estado.ts`
- `src/core/models/Contenido.ts`
- `src/core/models/CreateProductInput.ts`
- `src/core/models/UpdateProductInput.ts`
- `src/core/models/ValidatedProductInput.ts`
- `src/core/validation/ProductValidator.ts`
- `src/core/services/ProductService.ts`
- `src/adapters/outbound/persistence/InMemoryProductRepository.ts`
- `src/adapters/inbound/catalog/ProductController.ts`
- `src/core/errors/ProductErrorMapper.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/core/models/ValidatedProductUpdate.ts`
- `src/core/models/HttpErrorResponse.ts`
- `src/core/errors/ProductValidationError.ts`
- `src/core/errors/ProductNotFoundError.ts`
- `src/core/errors/DuplicateSkuError.ts`
- `src/core/ports/ProductValidatorPort.ts`
- `src/core/ports/ProductRepository.ts`
- `src/core/ports/ProductCatalogPort.ts`
- `src/adapters/inbound/http/errorHandler.ts`
- `src/main.ts`
- `src/app.ts`
- `src/server.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src/` (presente)
- `src/core/` (presente)
- `src/core/models/` (presente)
- `src/core/ports/` (presente)
- `src/core/errors/` (presente)
- `src/core/validation/` (presente)
- `src/core/services/` (presente)
- `src/adapters/` (presente)
- `src/adapters/inbound/` (presente)
- `src/adapters/inbound/catalog/` (presente)
- `src/adapters/inbound/http/` (presente)
- `src/adapters/outbound/` (presente)
- `src/adapters/outbound/persistence/` (presente)
- `src/tests/` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal ligera con núcleo de dominio, puertos, casos de uso y adaptadores de entrada y salida; composición de dependencias en el borde de la aplicación**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e c2-3)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
