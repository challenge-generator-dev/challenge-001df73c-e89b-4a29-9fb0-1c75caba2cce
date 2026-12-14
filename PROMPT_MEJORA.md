# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/core/validation/ProductValidator.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/services/ProductService.ts` — La pieza p2 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/adapters/outbound/persistence/InMemoryProductRepository.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/adapters/inbound/catalog/ProductController.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/errors/ProductErrorMapper.ts` — La pieza p5 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e c2-3)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Desarrollo de Endpoints REST con Validación y Manejo de Errores
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición del Modelo de Datos — objetivo: Definir la estructura de datos para los productos y establecer las validaciones básicas. — entregable (NO resolver): Modelo de producto documentado y reglas de validación convertidas en un validador ejecutable y verificable.
- Fase 2: Implementación de Endpoints REST — objetivo: Implementar los endpoints REST para crear, leer, actualizar y eliminar productos. — entregable (NO resolver): Endpoints REST funcionales con validación de entrada y manejo de errores.
- Fase 3: Pruebas Unitarias y de Integración — objetivo: Escribir pruebas unitarias y de integración para asegurar la funcionalidad y la robustez del sistema. — entregable (NO resolver): Suite Jest unitaria y de integración, respaldada por un mapeador centralizado que hace consistentes y seguros los errores HTTP del catálogo.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "ts-node": "10.9.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/core/models/Product.ts ===
/**
 * Modelo de dominio que representa un producto del catálogo.
 *
 * El contrato público del API usa exactamente estos campos: las fechas viajan
 * como cadenas ISO-8601 para que la serialización JSON sea estable y las
 * pruebas no dependan de la zona horaria del proceso.
 */
export interface Product {
  id: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

/** Datos necesarios para construir un producto ya persistido. */
export interface ProductBuildParams {
  id: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  /** Marca temporal inyectable para que las pruebas sean deterministas. */
  now?: string;
}

/**
 * Construye un producto garantizando que createdAt y updatedAt comparten la
 * misma marca temporal en el momento del alta.
 */
export function buildProduct(params: ProductBuildParams): Product {
  const timestamp = params.now ?? new Date().toISOString();

  return {
    id: params.id,
    sku: params.sku,
    name: params.name,
    price: params.price,
    stock: params.stock,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

/**
 * Devuelve una copia defensiva: el repositorio en memoria nunca debe exponer
 * referencias mutables de su estado interno.
 */
export function cloneProduct(product: Product): Product {
  return {
    id: product.id,
    sku: product.sku,
    name: product.name,
    price: product.price,
    stock: product.stock,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

/** Verificación estructural usada en los límites del sistema. */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.sku === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isFinite(candidate.stock) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

// === ARCHIVO: src/core/models/Estado.ts ===
/**
 * Estado contractual del ciclo de vida de un producto del catálogo.
 *
 * Se modela como unión de literales en lugar de enum para que los valores
 * serializados sean autoexplicativos y comparables sin importar el runtime.
 */
export const ESTADOS_PRODUCTO = ['ACTIVO', 'INACTIVO', 'AGOTADO'] as const;

export type Estado = (typeof ESTADOS_PRODUCTO)[number];

/** Estado inicial que recibe todo producto dado de alta con stock disponible. */
export const ESTADO_POR_DEFECTO: Estado = 'ACTIVO';

/** Type guard para validar valores que llegan desde fuera del núcleo. */
export function esEstado(value: unknown): value is Estado {
  return (
    typeof value === 'string' &&
    (ESTADOS_PRODUCTO as readonly string[]).includes(value)
  );
}

/**
 * Deriva el estado operativo a partir del inventario disponible.
 * Un producto sin stock queda AGOTADO aunque siga publicado en el catálogo.
 */
export function derivarEstado(stock: number, activo = true): Estado {
  if (!activo) {
    return 'INACTIVO';
  }

  return stock > 0 ? 'ACTIVO' : 'AGOTADO';
}

/** Representación legible para mensajes y documentación del contrato. */
export function estadoLegible(estado: Estado): string {
  switch (estado) {
    case 'ACTIVO':
      return 'Producto disponible para la venta';
    case 'INACTIVO':
      return 'Producto retirado temporalmente del catálogo';
    case 'AGOTADO':
      return 'Producto sin existencias disponibles';
    default: {
      const exhaustivo: never = estado;
      return exhaustivo;
    }
  }
}

// === ARCHIVO: src/core/models/Contenido.ts ===
import {
  ESTADO_POR_DEFECTO,
  esEstado,
  type Estado,
} from './Estado';

/**
 * Envoltorio contractual genérico para contenido entregado por el núcleo.
 *
 * Permite adjuntar el estado operativo y una marca temporal sin acoplar el
 * contrato HTTP de Product a metadatos que solo interesan a algunos
 * consumidores. El parámetro por defecto mantiene usable el tipo desnudo.
 */
export interface Contenido<T = unknown> {
  readonly estado: Estado;
  readonly datos: T;
  readonly generadoEn: string;
}

export interface ContenidoOptions {
  readonly estado?: Estado;
  readonly generadoEn?: string;
}

/** Fábrica que centraliza los valores por defecto del envoltorio. */
export function crearContenido<T>(
  datos: T,
  options: ContenidoOptions = {},
): Contenido<T> {
  const estado = options.estado ?? ESTADO_POR_DEFECTO;

  if (!esEstado(estado)) {
    throw new TypeError(`Estado de contenido no soportado: ${String(estado)}`);
  }

  return {
    estado,
    datos,
    generadoEn: options.generadoEn ?? new Date().toISOString(),
  };
}

/**
 * Transforma el payload conservando los metadatos del contenido original.
 * Es útil para proyectar un agregado de dominio a su representación pública.
 */
export function mapearContenido<T, R>(
  contenido: Contenido<T>,
  transform: (datos: T) => R,
): Contenido<R> {
  return {
    estado: contenido.estado,
    datos: transform(contenido.datos),
    generadoEn: contenido.generadoEn,
  };
}

/** Verificación estructural del envoltorio cuando cruza un límite externo. */
export function esContenido(value: unknown): value is Contenido<unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    esEstado(candidate.estado) &&
    'datos' in candidate &&
    typeof candidate.generadoEn === 'string'
  );
}

// === ARCHIVO: src/core/models/CreateProductInput.ts ===
/**
 * Datos de entrada admitidos por POST /api/products.
 *
 * El controlador recibe el cuerpo como unknown y solo después de la
 * validación estructural y de negocio este tipo puede utilizarse en el
 * núcleo. Las reglas de precio positivo, stock entero y SKU único viven en
 * la capa de validación, no en la forma del tipo.
 */
export interface CreateProductInput {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export type CreateProductInputField = keyof CreateProductInput;

/** Orden estable usado al reportar detalles de validación al cliente. */
export const CREATE_PRODUCT_REQUIRED_FIELDS: readonly CreateProductInputField[] = [
  'sku',
  'name',
  'price',
  'stock',
];

/**
 * Comprobación estructural mínima. No reemplaza al validador de dominio:
 * únicamente descarta payloads que ni siquiera tienen la forma esperada.
 */
export function isCreateProductInput(value: unknown): value is CreateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.sku === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isFinite(candidate.stock)
  );
}

/**
 * Proyecta un payload desconocido a la entrada tipada o lanza un TypeError
 * explícito. Es útil en adaptadores que prefieren fallar rápido antes de
 * invocar al caso de uso.
 */
export function toCreateProductInput(value: unknown): CreateProductInput {
  if (!isCreateProductInput(value)) {
    throw new TypeError(
      'El cuerpo de creación debe incluir sku, name, price y stock con tipos válidos.',
    );
  }

  return {
    sku: value.sku,
    name: value.name,
    price: value.price,
    stock: value.stock,
  };
}

// === ARCHIVO: src/core/models/UpdateProductInput.ts ===
/**
 * Datos opcionales admitidos por PUT /api/products/:id.
 *
 * La actualización parcial exige que al menos un campo esté presente; esa
 * invariante se verifica con hasUpdatableField y se reporta como error de
 * validación desde la capa correspondiente.
 */
export interface UpdateProductInput {
  sku?: string;
  name?: string;
  price?: number;
  stock?: number;
}

export type UpdateProductInputField = keyof UpdateProductInput;

export const UPDATABLE_PRODUCT_FIELDS: readonly UpdateProductInputField[] = [
  'sku',
  'name',
  'price',
  'stock',
];

/** Indica si el payload trae al menos un campo actualizable definido. */
export function hasUpdatableField(value: UpdateProductInput): boolean {
  return UPDATABLE_PRODUCT_FIELDS.some((field) => value[field] !== undefined);
}

/**
 * Verificación estructural tolerante: los campos ausentes son válidos y las
 * propiedades desconocidas se ignoran para no acoplar el contrato a detalles
 * internos del transporte.
 */
export function isUpdateProductInput(value: unknown): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  const skuValido = candidate.sku === undefined || typeof candidate.sku === 'string';
  const nombreValido =
    candidate.name === undefined || typeof candidate.name === 'string';
  const precioValido =
    candidate.price === undefined ||
    (typeof candidate.price === 'number' && Number.isFinite(candidate.price));
  const stockValido =
    candidate.stock === undefined ||
    (typeof candidate.stock === 'number' && Number.isFinite(candidate.stock));

  return skuValido && nombreValido && precioValido && stockValido;
}

/** Copia únicamente los campos presentes para no sobrescribir con undefined. */
export function toUpdateProductInput(value: unknown): UpdateProductInput {
  if (!isUpdateProductInput(value)) {
    throw new TypeError('El cuerpo de actualización contiene tipos inválidos.');
  }

  const result: UpdateProductInput = {};

  if (value.sku !== undefined) {
    result.sku = value.sku;
  }
  if (value.name !== undefined) {
    result.name = value.name;
  }
  if (value.price !== undefined) {
    result.price = value.price;
  }
  if (value.stock !== undefined) {
    result.stock = value.stock;
  }

  return result;
}

// === ARCHIVO: src/core/models/ValidatedProductInput.ts ===
import type { CreateProductInput } from './CreateProductInput';

/**
 * Entrada de creación que ya superó las invariantes de negocio.
 *
 * El núcleo puede confiar en este tipo: sku y name llegan normalizados y el
 * precio queda redondeado a dos decimales. Su forma coincide con
 * CreateProductInput para que adaptadores y pruebas puedan construirlo sin
 * conversiones adicionales.
 */
export interface ValidatedProductInput {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

/** Normaliza el SKU a una representación canónica comparable sin ambigüedad. */
export function normalizeSku(sku: string): string {
  return sku.trim().toUpperCase();
}

/** Colapsa espacios internos repetidos para evitar nombres visualmente iguales. */
export function normalizeProductName(name: string): string {
  return name.trim().replace(/\s+/g, ' ');
}

/** Redondeo monetario estable a dos decimales. */
export function roundPrice(price: number): number {
  return Math.round((price + Number.EPSILON) * 100) / 100;
}

/** Construye la entrada validada aplicando las normalizaciones del dominio. */
export function toValidatedProductInput(
  input: CreateProductInput,
): ValidatedProductInput {
  return {
    sku: normalizeSku(input.sku),
    name: normalizeProductName(input.name),
    price: roundPrice(input.price),
    stock: input.stock,
  };
}

/** Convierte la entrada validada de vuelta al contrato de transporte. */
export function toCreateProductInput(
  input: ValidatedProductInput,
): CreateProductInput {
  return {
    sku: input.sku,
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}

/** Verificación estructural para datos que reingresan al núcleo. */
export function isValidatedProductInput(
  value: unknown,
): value is ValidatedProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.sku === 'string' &&
    candidate.sku.length > 0 &&
    typeof candidate.name === 'string' &&
    candidate.name.length > 0 &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock)
  );
}

// === ARCHIVO: src/core/validation/ProductValidator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductValidationError } from '../errors/ProductValidationError';
import { CreateProductInput } from '../models/CreateProductInput';
import {
  hasUpdatableField,
  UpdateProductInput,
} from '../models/UpdateProductInput';
import {
  normalizeProductName,
  normalizeSku,
  roundPrice,
  ValidatedProductInput,
} from '../models/ValidatedProductInput';
import { ValidatedProductUpdate } from '../models/ValidatedProductUpdate';
import { ProductValidatorPort } from '../ports/ProductValidatorPort';

interface ProductFieldIssue {
  field: string;
  message: string;
}

/** Mensaje único para que el contrato externo sea estable entre operaciones. */
const VALIDATION_ERROR_MESSAGE = 'Los datos del producto no son válidos.';

/**
 * Formato aceptado para identificadores de producto.
 *
 * Es deliberadamente permisivo: admite UUID, identificadores numéricos y
 * slugs como "missing-id" o "prod-001". Solo rechaza valores vacíos,
 * excesivamente largos o con caracteres de control y espacios, que nunca
 * forman parte de una identidad válida.
 */
const IDENTIFIER_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;

/**
 * Implementa las invariantes de validación del catálogo.
 *
 * La clase vive en el núcleo: no conoce Express, Supertest ni el mecanismo
 * de persistencia. Recibe datos de transporte ya tipados y devuelve datos
 * normalizados que el resto del dominio puede consumir con confianza.
 */
export class ProductValidator implements ProductValidatorPort {
  /**
   * Valida un alta completa y acumula todos los problemas de campos en un
   * único error para que el cliente pueda corregir el payload de una vez.
   */
  validateCreate(input: CreateProductInput): ValidatedProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  /**
   * Valida una actualización parcial: exige al menos un campo modificable y
   * normaliza únicamente los campos presentes para no sobrescribir el resto.
   */
  validateUpdate(input: UpdateProductInput): ValidatedProductUpdate {
    throw new Error('TODO(reto): validateUpdate');
  }

  /**
   * Normaliza y valida el identificador antes de que el caso de uso consulte
   * el almacenamiento, evitando búsquedas con valores vacíos o malformados.
   */
  validateId(id: string): string {
    throw new Error('TODO(reto): validateId');
  }

  private crearError(issues: ProductFieldIssue[]): ProductValidationError {
    throw new Error('TODO(reto): crearError');
  }
}

// === ARCHIVO: src/core/services/ProductService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import { DuplicateSkuError } from '../errors/DuplicateSkuError';
import { ProductNotFoundError } from '../errors/ProductNotFoundError';
import type { CreateProductInput } from '../models/CreateProductInput';
import { buildProduct } from '../models/Product';
import type { Product } from '../models/Product';
import { toUpdateProductInput } from '../models/UpdateProductInput';
import type { UpdateProductInput } from '../models/UpdateProductInput';
import type { ProductCatalogPort } from '../ports/ProductCatalogPort';
import type { ProductRepository } from '../ports/ProductRepository';
import type { ProductValidatorPort } from '../ports/ProductValidatorPort';

/**
 * Caso de uso del catálogo. Coordina validación, reglas de unicidad y
 * persistencia sin conocer el transporte HTTP ni el adaptador concreto.
 */
export class ProductService implements ProductCatalogPort {
  private readonly validator: ProductValidatorPort;
  private readonly repository: ProductRepository;

  constructor(
    first: ProductValidatorPort | ProductRepository,
    second: ProductRepository | ProductValidatorPort,
  ) {
    const primeroEsValidador =
      typeof (first as ProductValidatorPort).validateCreate === 'function';

    if (primeroEsValidador) {
      this.validator = first as ProductValidatorPort;
      this.repository = second as ProductRepository;
    } else {
      this.validator = second as ProductValidatorPort;
      this.repository = first as ProductRepository;
    }
  }

  async create(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}

// === ARCHIVO: src/adapters/outbound/persistence/InMemoryProductRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { cloneProduct } from '../../../core/models/Product';
import type { Product } from '../../../core/models/Product';
import type { ProductRepository } from '../../../core/ports/ProductRepository';

/**
 * Adaptador de salida que mantiene el catálogo en memoria.
 *
 * Cada instancia posee su propio mapa y todas las lecturas devuelven copias
 * defensivas: un consumidor no puede mutar el estado interno por referencia.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findBySku(sku: string): Promise<Product | null> {
    throw new Error('TODO(reto): findBySku');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async update(product: Product): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<boolean> {
    throw new Error('TODO(reto): delete');
  }
}

// === ARCHIVO: src/adapters/inbound/catalog/ProductController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response, Router } from 'express';

import type { CreateProductInput } from '../../../core/models/CreateProductInput';
import type { UpdateProductInput } from '../../../core/models/UpdateProductInput';
import type { ProductCatalogPort } from '../../../core/ports/ProductCatalogPort';

/**
 * Adaptador HTTP del catálogo. Traduce la petición al puerto de entrada y
 * deja que el middleware central de Express construya los errores externos.
 */
export class ProductController {
  constructor(private readonly catalog: ProductCatalogPort) {}

  registerRoutes(router: Router): void {
    router.post('/products', (req, res, next) => {
      throw new Error('TODO(reto): post');
    });
    router.get('/products', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });
    router.get('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });
    router.put('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): put');
    });
    router.patch('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): patch');
    });
    router.delete('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): delete');
    });
  }

  async create(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async list(
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async remove(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): remove');
  }
}

// === ARCHIVO: src/core/errors/ProductErrorMapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { HttpErrorResponse } from '../models/HttpErrorResponse';
import { DuplicateSkuError } from './DuplicateSkuError';
import { ProductNotFoundError } from './ProductNotFoundError';
import { ProductValidationError } from './ProductValidationError';

interface HttpErrorDetail {
  field: string;
  message: string;
}

interface HttpErrorPayload {
  code: string;
  message: string;
  details?: HttpErrorDetail[];
}

interface HttpErrorEnvelope {
  error: HttpErrorPayload;
}

interface MappedHttpError {
  status: number;
  body: HttpErrorEnvelope;
}

const VALIDATION_MESSAGE = 'La solicitud contiene datos inválidos.';
const INVALID_JSON_MESSAGE = 'El cuerpo de la solicitud no contiene JSON válido.';
const NOT_FOUND_MESSAGE = 'El producto solicitado no existe.';
const DUPLICATE_SKU_MESSAGE = 'Ya existe un producto con el SKU indicado.';
const INTERNAL_ERROR_MESSAGE = 'Ocurrió un error interno. Inténtalo nuevamente.';

function isRecord(value: unknown): value is Record<string, unknown> {
  throw new Error('TODO(reto): isRecord');
}

function readMessage(error: unknown, fallback: string): string {
  throw new Error('TODO(reto): readMessage');
}

function toDetail(value: unknown, fallbackField?: string): HttpErrorDetail | null {
  throw new Error('TODO(reto): toDetail');
}

function normalizeDetails(value: unknown): HttpErrorDetail[] | undefined {
  throw new Error('TODO(reto): normalizeDetails');
}

export class ProductErrorMapper {
  toHttpError(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): toHttpError');
  }

  private isJsonParserError(error: unknown): boolean {
    throw new Error('TODO(reto): isJsonParserError');
  }

  private hasMarker(error: unknown, name: string, code: string): boolean {
    throw new Error('TODO(reto): hasMarker');
  }

  private extractValidationDetails(
    error: unknown,
  ): HttpErrorDetail[] | undefined {
    throw new Error('TODO(reto): extractValidationDetails');
  }

  private buildResponse(
    status: number,
    code: string,
    message: string,
    details?: HttpErrorDetail[],
  ): HttpErrorResponse {
    throw new Error('TODO(reto): buildResponse');
  }
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { ProductValidationError } from '../core/errors/ProductValidationError';
import { CreateProductInput } from '../core/models/CreateProductInput';
import { ProductValidator } from '../core/validation/ProductValidator';

interface ErrorDetailLike {
  field?: unknown;
  message?: unknown;
}

/**
 * Ejecuta una operación que debe fallar y devuelve el error capturado.
 * Si no lanza nada, la prueba falla de forma explícita.
 */
function capturarError(accion: () => unknown): unknown {
  try {
    accion();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la validación lanzara ProductValidationError.');
}

function leerDetalles(error: unknown): ErrorDetailLike[] {
  if (typeof error !== 'object' || error === null) {
    return [];
  }

  const detalles = (error as { details?: unknown }).details;

  if (!Array.isArray(detalles)) {
    return [];
  }

  return detalles.filter(
    (detalle): detalle is ErrorDetailLike =>
      typeof detalle === 'object' && detalle !== null,
  );
}

/**
 * Comprueba que el error señale un campo concreto, ya sea mediante los
 * detalles estructurados o, como respaldo, mediante el mensaje legible.
 */
function mencionaCampo(error: unknown, campo: string): boolean {
  const buscado = campo.toLowerCase();

  const presenteEnDetalles = leerDetalles(error).some((detalle) => {
    const nombreCampo =
      typeof detalle.field === 'string' ? detalle.field.toLowerCase() : '';
    const mensajeDetalle =
      typeof detalle.message === 'string'
        ? detalle.message.toLowerCase()
        : '';

    return nombreCampo === buscado || mensajeDetalle.includes(buscado);
  });

  if (presenteEnDetalles) {
    return true;
  }

  const mensaje =
    error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();

  return mensaje.includes(buscado);
}

describe('ProductValidator', () => {
  const validator = new ProductValidator();

  it('valida y normaliza un producto completo', () => {
    const entrada: CreateProductInput = {
      sku: ' sku-001 ',
      name: ' Teclado ',
      price: 49.9,
      stock: 10,
    };

    const resultado = validator.validateCreate(entrada);

    expect(resultado).toEqual({
      sku: 'SKU-001',
      name: 'Teclado',
      price: 49.9,
      stock: 10,
    });
  });

  it('rechaza un precio negativo', () => {
    const error = capturarError(() =>
      validator.validateCreate({
        sku: 'SKU-001',
        name: 'Teclado',
        price: -0.01,
        stock: 10,
      }),
    );

    expect(error).toBeInstanceOf(ProductValidationError);
    expect(mencionaCampo(error, 'price')).toBe(true);
  });

  it('rechaza un sku ausente', () => {
    const entradaSinSku = {
      name: 'Teclado',
      price: 49.9,
      stock: 10,
    } as unknown as CreateProductInput;

    const error = capturarError(() => validator.validateCreate(entradaSinSku));

    expect(error).toBeInstanceOf(ProductValidationError);
    expect(mencionaCampo(error, 'sku')).toBe(true);
  });

  it('rechaza una actualizacion vacia', () => {
    const error = capturarError(() => validator.validateUpdate({}));

    expect(error).toBeInstanceOf(ProductValidationError);
  });

  it('rechaza stock fraccionario', () => {
    const error = capturarError(() =>
      validator.validateCreate({
        sku: 'SKU-001',
        name: 'Teclado',
        price: 49.9,
        stock: 2.5,
      }),
    );

    expect(error).toBeInstanceOf(ProductValidationError);
    expect(mencionaCampo(error, 'stock')).toBe(true);
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';

import { ProductController } from '../adapters/inbound/catalog/ProductController';
import { InMemoryProductRepository } from '../adapters/outbound/persistence/InMemoryProductRepository';
import { DuplicateSkuError } from '../core/errors/DuplicateSkuError';
import { ProductNotFoundError } from '../core/errors/ProductNotFoundError';
import type { CreateProductInput } from '../core/models/CreateProductInput';
import type { Product } from '../core/models/Product';
import type { ProductCatalogPort } from '../core/ports/ProductCatalogPort';
import type { ProductRepository } from '../core/ports/ProductRepository';
import type { ProductValidatorPort } from '../core/ports/ProductValidatorPort';
import { ProductService } from '../core/services/ProductService';

interface ResponseDouble {
  status: jest.Mock;
  json: jest.Mock;
  send: jest.Mock;
}

function productoDePrueba(overrides: Partial<Product> = {}): Product {
  return {
    id: 'p-1',
    sku: 'SKU-1',
    name: 'Teclado',
    price: 100,
    stock: 5,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function crearValidadorDoble(
  overrides: Record<string, jest.Mock> = {},
): ProductValidatorPort {
  return {
    validateCreate: jest.fn(),
    validateUpdate: jest.fn(),
    validateId: jest.fn((id: string) => id),
    ...overrides,
  } as unknown as ProductValidatorPort;
}

function crearRepositorioDoble(overrides: Record<string, jest.Mock> = {}): {
  repositorio: ProductRepository;
  mocks: {
    save: jest.Mock;
    findById: jest.Mock;
    findBySku: jest.Mock;
    findAll: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
} {
  const mocks = {
    save: jest.fn(),
    findById: jest.fn(),
    findBySku: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    ...overrides,
  };

  return {
    repositorio: mocks as unknown as ProductRepository,
    mocks,
  };
}

function crearCatalogoDoble(overrides: Record<string, jest.Mock> = {}): {
  catalogo: ProductCatalogPort;
  mocks: {
    create: jest.Mock;
    list: jest.Mock;
    getById: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
} {
  const mocks = {
    create: jest.fn(),
    list: jest.fn(),
    getById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    ...overrides,
  };

  return {
    catalogo: mocks as unknown as ProductCatalogPort,
    mocks,
  };
}

function crearRequestDoble(
  params: Record<string, string> = {},
  body?: unknown,
): Request {
  return { params, body } as unknown as Request;
}

function crearResponseDoble(): ResponseDouble {
  const response = {} as ResponseDouble;
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  response.send = jest.fn().mockReturnValue(response);
  return response;
}

function comoResponse(doble: ResponseDouble): Response {
  return doble as unknown as Response;
}

function comoNext(mock: jest.Mock): NextFunction {
  return mock as unknown as NextFunction;
}

interface RutaRegistrada {
  path: string;
  method: string;
}

function obtenerRutas(router: Router): RutaRegistrada[] {
  const capas = (
    router as unknown as {
      stack: Array<{
        route?: { path: string; methods: Record<string, boolean> };
      }>;
    }
  ).stack;

  const rutas: RutaRegistrada[] = [];

  for (const capa of capas) {
    if (!capa.route) {
      continue;
    }

    for (const method of Object.keys(capa.route.methods)) {
      rutas.push({ path: capa.route.path, method });
    }
  }

  return rutas;
}

describe('ProductService', () => {
  it('crea un producto valido y lo persiste', async () => {
    const entrada: CreateProductInput = {
      sku: ' sku-1 ',
      name: ' Teclado ',
      price: 10.126,
      stock: 5,
    };
    const validado = {
      sku: 'SKU-1',
      name: 'Teclado',
      price: 10.13,
      stock: 5,
    };
    const validateCreate = jest.fn().mockReturnValue(validado);
    const findBySku = jest.fn().mockResolvedValue(null);
    const save = jest
      .fn()
      .mockImplementation(async (producto: Product) => producto);
    const servicio = new ProductService(
      crearValidadorDoble({ validateCreate }),
      crearRepositorioDoble({ findBySku, save }).repositorio,
    );

    const resultado = await servicio.create(entrada);

    expect(validateCreate).toHaveBeenCalledWith(entrada);
    expect(findBySku).toHaveBeenCalledWith('SKU-1');
    expect(save).toHaveBeenCalledTimes(1);

    const persistido = save.mock.calls[0][0] as Product;
    expect(persistido).toMatchObject(validado);
    expect(persistido.id).toEqual(expect.any(String));
    expect(persistido.id.length).toBeGreaterThan(0);
    expect(persistido.createdAt).toEqual(expect.any(String));
    expect(persistido.updatedAt).toBe(persistido.createdAt);
    expect(resultado).toBe(persistido);
  });

  it('devuelve un producto existente por id', async () => {
    const producto = productoDePrueba();
    const findById = jest.fn().mockResolvedValue(producto);
    const servicio = new ProductService(
      crearValidadorDoble(),
      crearRepositorioDoble({ findById }).repositorio,
    );

    const resultado = await servicio.getById('p-1');

    expect(findById).toHaveBeenCalledWith('p-1');
    expect(resultado).toBe(producto);
  });

  it('actualiza un producto existente sin alterar su creacion', async () => {
    const existente = productoDePrueba();
    const validateUpdate = jest
      .fn()
      .mockReturnValue({ price: 80, stock: 2 });
    const findById = jest.fn().mockResolvedValue(existente);
    const update = jest
      .fn()
      .mockImplementation(async (producto: Product) => producto);
    const servicio = new ProductService(
      crearValidadorDoble({ validateUpdate }),
      crearRepositorioDoble({ findById, update }).repositorio,
    );
    const cambios = { price: 80, stock: 2 };

    const resultado = await servicio.update('p-1', cambios);

    expect(validateUpdate).toHaveBeenCalledWith(cambios);
    expect(findById).toHaveBeenCalledWith('p-1');
    expect(update).toHaveBeenCalledTimes(1);

    const persistido = update.mock.calls[0][0] as Product;
    expect(persistido.id).toBe(existente.id);
    expect(persistido.createdAt).toBe(existente.createdAt);
    expect(persistido.sku).toBe(existente.sku);
    expect(persistido.name).toBe(existente.name);
    expect(persistido.price).toBe(80);
    expect(persistido.stock).toBe(2);
    expect(persistido.updatedAt).not.toBe(existente.updatedAt);
    expect(resultado).toBe(persistido);
  });

  it('impide crear un sku duplicado', async () => {
    const validateCreate = jest.fn().mockReturnValue({
      sku: 'SKU-1',
      name: 'Teclado',
      price: 100,
      stock: 5,
    });
    const findBySku = jest.fn().mockResolvedValue(productoDePrueba());
    const save = jest.fn();
    const servicio = new ProductService(
      crearValidadorDoble({ validateCreate }),
      crearRepositorioDoble({ findBySku, save }).repositorio,
    );

    await expect(
      servicio.create({
        sku: 'sku-1',
        name: 'Teclado',
        price: 100,
        stock: 5,
      }),
    ).rejects.toBeInstanceOf(DuplicateSkuError);

    expect(findBySku).toHaveBeenCalledWith('SKU-1');
    expect(save).not.toHaveBeenCalled();
  });

  it('informa la eliminacion de un producto inexistente', async () => {
    const findById = jest.fn().mockResolvedValue(null);
    const eliminar = jest.fn();
    const servicio = new ProductService(
      crearValidadorDoble(),
      crearRepositorioDoble({ findById, delete: eliminar }).repositorio,
    );

    await expect(servicio.delete('inexistente')).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );

    expect(findById).toHaveBeenCalledWith('inexistente');
    expect(eliminar).not.toHaveBeenCalled();
  });
});

describe('InMemoryProductRepository', () => {
  it('guarda y recupera productos por id y sku', async () => {
    const repositorio = new InMemoryProductRepository();
    const producto = productoDePrueba();

    await repositorio.save(producto);

    const porId = await repositorio.findById('p-1');
    const porSku = await repositorio.findBySku('SKU-1');
    const todos = await repositorio.findAll();

    expect(porId).toEqual(producto);
    expect(porId).not.toBe(producto);
    expect(porSku).toEqual(producto);
    expect(porSku).not.toBe(producto);
    expect(todos).toEqual([producto]);
  });

  it('mantiene aisladas las instancias del repositorio', async () => {
    const instanciaA = new InMemoryProductRepository();
    const instanciaB = new InMemoryProductRepository();

    await instanciaA.save(productoDePrueba());

    expect(await instanciaB.findAll()).toEqual([]);
    expect(await instanciaA.findAll()).toHaveLength(1);
  });

  it('elimina una sola vez y reporta ids inexistentes', async () => {
    const repositorio = new InMemoryProductRepository();
    await repositorio.save(productoDePrueba());
    await repositorio.save(
      productoDePrueba({ id: 'p-2', sku: 'SKU-2', name: 'Mouse' }),
    );

    expect(await repositorio.delete('p-1')).toBe(true);
    expect(await repositorio.delete('p-1')).toBe(false);

    const restantes = await repositorio.findAll();
    expect(restantes.map((producto) => producto.id)).toEqual(['p-2']);
  });
});

describe('ProductController', () => {
  it('POST de producto valido responde 201', async () => {
    const producto = productoDePrueba();
    const create = jest.fn().mockResolvedValue(producto);
    const { catalogo, mocks } = crearCatalogoDoble({ create });
    const controlador = new ProductController(catalogo);
    const cuerpo: CreateProductInput = {
      sku: 'SKU-1',
      name: 'Teclado',
      price: 100,
      stock: 5,
    };
    const req = crearRequestDoble({}, cuerpo);
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.create(req, comoResponse(res), comoNext(next));

    expect(mocks.create).toHaveBeenCalledWith(cuerpo);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(producto);
    expect(next).not.toHaveBeenCalled();
  });

  it('GET del catalogo responde 200', async () => {
    const productos = [
      productoDePrueba(),
      productoDePrueba({ id: 'p-2', sku: 'SKU-2', name: 'Mouse' }),
    ];
    const list = jest.fn().mockResolvedValue(productos);
    const { catalogo, mocks } = crearCatalogoDoble({ list });
    const controlador = new ProductController(catalogo);
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.list(
      crearRequestDoble(),
      comoResponse(res),
      comoNext(next),
    );

    expect(mocks.list).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(productos);
    expect(next).not.toHaveBeenCalled();
  });

  it('PATCH de producto valido responde 200', async () => {
    const actualizado = productoDePrueba({ price: 90, stock: 3 });
    const update = jest.fn().mockResolvedValue(actualizado);
    const { catalogo, mocks } = crearCatalogoDoble({ update });
    const controlador = new ProductController(catalogo);
    const cambios = { price: 90, stock: 3 };
    const req = crearRequestDoble({ id: 'p-1' }, cambios);
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.update(req, comoResponse(res), comoNext(next));

    expect(mocks.update).toHaveBeenCalledWith('p-1', cambios);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(actualizado);
    expect(next).not.toHaveBeenCalled();
  });

  it('DELETE de producto existente responde 204', async () => {
    const eliminar = jest.fn().mockResolvedValue(undefined);
    const { catalogo, mocks } = crearCatalogoDoble({ delete: eliminar });
    const controlador = new ProductController(catalogo);
    const req = crearRequestDoble({ id: 'p-1' });
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.remove(req, comoResponse(res), comoNext(next));

    expect(mocks.delete).toHaveBeenCalledWith('p-1');
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalledTimes(1);
    expect(res.json).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it('delega al manejador de Express un producto inexistente', async () => {
    const error = new ProductNotFoundError('inexistente');
    const getById = jest.fn().mockRejectedValue(error);
    const { catalogo, mocks } = crearCatalogoDoble({ getById });
    const controlador = new ProductController(catalogo);
    const req = crearRequestDoble({ id: 'inexistente' });
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.getById(req, comoResponse(res), comoNext(next));

    expect(mocks.getById).toHaveBeenCalledWith('inexistente');
    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
    expect(res.send).not.toHaveBeenCalled();
  });

  it('registra las rutas REST de coleccion e item', () => {
    const { catalogo } = crearCatalogoDoble();
    const controlador = new ProductController(catalogo);
    const router = Router();

    controlador.registerRoutes(router);

    expect(obtenerRutas(router)).toEqual(
      expect.arrayContaining([
        { path: '/products', method: 'post' },
        { path: '/products', method: 'get' },
        { path: '/products/:id', method: 'get' },
        { path: '/products/:id', method: 'put' },
        { path: '/products/:id', method: 'patch' },
        { path: '/products/:id', method: 'delete' },
      ]),
    );
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { DuplicateSkuError } from '../core/errors/DuplicateSkuError';
import { ProductNotFoundError } from '../core/errors/ProductNotFoundError';
import { ProductErrorMapper } from '../core/errors/ProductErrorMapper';
import { ProductValidationError } from '../core/errors/ProductValidationError';

interface ErrorDetail {
  field: string;
  message: string;
}

interface MappedErrorView {
  status: number;
  body: {
    error: {
      code: string;
      message: string;
      details?: ErrorDetail[];
    };
  };
}

function createDomainError<T extends Error>(
  errorType: { prototype: T },
  name: string,
  properties: Record<string, unknown>,
): T {
  const instance = Object.create(errorType.prototype) as T;
  const ownProperties: Record<string, unknown> = { name, ...properties };

  for (const [key, value] of Object.entries(ownProperties)) {
    Object.defineProperty(instance, key, {
      value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }

  return instance;
}

function mapError(
  mapper: ProductErrorMapper,
  error: unknown,
): MappedErrorView {
  return mapper.toHttpError(error) as unknown as MappedErrorView;
}

describe('ProductErrorMapper', () => {
  const mapper = new ProductErrorMapper();

  it('traduce validacion a 400 con detalle por campo', () => {
    const details: ErrorDetail[] = [
      { field: 'price', message: 'El precio debe ser mayor que cero.' },
    ];
    const error = createDomainError(
      ProductValidationError,
      'ProductValidationError',
      {
        message: 'Los datos del producto no son válidos.',
        details,
      },
    );

    const response = mapError(mapper, error);

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.details).toEqual(details);
  });

  it('traduce producto inexistente a 404', () => {
    const error = createDomainError(
      ProductNotFoundError,
      'ProductNotFoundError',
      {
        message: 'No existe un producto con id p-404.',
        id: 'p-404',
        productId: 'p-404',
      },
    );

    const response = mapError(mapper, error);

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('PRODUCT_NOT_FOUND');
  });

  it('traduce sku duplicado a 409', () => {
    const error = createDomainError(DuplicateSkuError, 'DuplicateSkuError', {
      message: 'Ya existe un producto con el SKU SKU-001.',
      sku: 'SKU-001',
    });

    const response = mapError(mapper, error);

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('SKU_ALREADY_EXISTS');
  });

  it('traduce json malformado a 400', () => {
    const parserError = Object.assign(
      new SyntaxError('Unexpected token } in JSON at position 12'),
      {
        type: 'entity.parse.failed',
        status: 400,
        statusCode: 400,
        body: '{"sku":}',
      },
    );

    const response = mapError(mapper, parserError);
    const serialized = JSON.stringify(response);

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('INVALID_JSON');
    expect(serialized).not.toContain('Unexpected token');
  });

  it('oculta un fallo desconocido tras un 500 generico', () => {
    const internalError = new Error('detalle privado');
    internalError.stack = 'Error: detalle privado\n    at operacionSecreta';

    const response = mapError(mapper, internalError);
    const serialized = JSON.stringify(response);

    expect(response.status).toBe(500);
    expect(response.body.error.code).toBe('INTERNAL_ERROR');
    expect(response.body.error.details).toBeUndefined();
    expect(serialized).not.toContain('detalle privado');
    expect(serialized).not.toContain('operacionSecreta');
    expect(serialized).not.toContain('stack');
  });
});

// === ARCHIVO: src/core/models/ValidatedProductUpdate.ts ===
import type { UpdateProductInput } from './UpdateProductInput';
import {
  normalizeProductName,
  normalizeSku,
  roundPrice,
} from './ValidatedProductInput';

/**
 * Actualización parcial que ya superó las invariantes de negocio.
 *
 * Conserva la semántica de UpdateProductInput: solo aparecen los campos que el
 * cliente pidió modificar. La diferencia es que sku, nombre y precio llegan
 * normalizados, de modo que el caso de uso puede combinarlos con el producto
 * existente sin repetir reglas de formato.
 */
export interface ValidatedProductUpdate {
  readonly sku?: string;
  readonly name?: string;
  readonly price?: number;
  readonly stock?: number;
}

/**
 * Proyecta una actualización estructuralmente válida a su forma normalizada.
 * No decide si el payload es aceptable: esa responsabilidad pertenece al
 * validador, que debe invocarse antes de construir este tipo.
 */
export function toValidatedProductUpdate(
  input: UpdateProductInput,
): ValidatedProductUpdate {
  const result: {
    sku?: string;
    name?: string;
    price?: number;
    stock?: number;
  } = {};

  if (input.sku !== undefined) {
    result.sku = normalizeSku(input.sku);
  }
  if (input.name !== undefined) {
    result.name = normalizeProductName(input.name);
  }
  if (input.price !== undefined) {
    result.price = roundPrice(input.price);
  }
  if (input.stock !== undefined) {
    result.stock = input.stock;
  }

  return result;
}

/** Indica si quedó al menos un campo listo para aplicar sobre el producto. */
export function hasValidatedUpdateField(update: ValidatedProductUpdate): boolean {
  return (
    update.sku !== undefined ||
    update.name !== undefined ||
    update.price !== undefined ||
    update.stock !== undefined
  );
}

/**
 * Verificación estructural de datos que reingresan al núcleo ya normalizados.
 * Las propiedades desconocidas se ignoran para no acoplar el tipo a detalles
 * del transporte.
 */
export function isValidatedProductUpdate(
  value: unknown,
): value is ValidatedProductUpdate {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  const skuValido =
    candidate.sku === undefined ||
    (typeof candidate.sku === 'string' &&
      candidate.sku.length > 0 &&
      candidate.sku === normalizeSku(candidate.sku));

  const nombreValido =
    candidate.name === undefined ||
    (typeof candidate.name === 'string' &&
      candidate.name.length > 0 &&
      candidate.name === normalizeProductName(candidate.name));

  const precioValido =
    candidate.price === undefined ||
    (typeof candidate.price === 'number' &&
      Number.isFinite(candidate.price) &&
      candidate.price >= 0 &&
      candidate.price === roundPrice(candidate.price));

  const stockValido =
    candidate.stock === undefined ||
    (typeof candidate.stock === 'number' &&
      Number.isInteger(candidate.stock) &&
      candidate.stock >= 0);

  if (!skuValido || !nombreValido || !precioValido || !stockValido) {
    return false;
  }

  return (
    candidate.sku !== undefined ||
    candidate.name !== undefined ||
    candidate.price !== undefined ||
    candidate.stock !== undefined
  );
}

// === ARCHIVO: src/core/models/HttpErrorResponse.ts ===
/**
 * Detalle de validación asociado a un campo concreto del payload.
 * El cliente puede usarlo para señalar el input que debe corregir.
 */
export interface HttpErrorDetail {
  field: string;
  message: string;
}

/**
 * Cuerpo uniforme de error expuesto por la API.
 *
 * El núcleo nunca publica stack traces ni mensajes internos: code permite
 * decidir de forma programática y message ofrece una explicación segura.
 */
export interface HttpErrorPayload {
  code: string;
  message: string;
  details?: HttpErrorDetail[];
}

/** Sobre del contrato: toda respuesta de error cuelga de la clave error. */
export interface HttpErrorEnvelope {
  error: HttpErrorPayload;
}

/**
 * Respuesta ya traducida, lista para que el adaptador HTTP fije el status y
 * serialice el body sin conocer la causa original del fallo.
 */
export interface HttpErrorResponse {
  status: number;
  body: HttpErrorEnvelope;
}

/** Construye el sobre uniforme copiando los detalles para evitar mutaciones. */
export function buildHttpErrorResponse(
  status: number,
  code: string,
  message: string,
  details?: readonly HttpErrorDetail[],
): HttpErrorResponse {
  const payload: HttpErrorPayload = { code, message };

  if (details !== undefined && details.length > 0) {
    payload.details = details.map((detail) => ({
      field: detail.field,
      message: detail.message,
    }));
  }

  return {
    status,
    body: { error: payload },
  };
}

/** Verificación estructural usada en pruebas y límites del adaptador HTTP. */
export function isHttpErrorResponse(value: unknown): value is HttpErrorResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (typeof candidate.status !== 'number' || !Number.isInteger(candidate.status)) {
    return false;
  }

  if (
    typeof candidate.body !== 'object' ||
    candidate.body === null ||
    Array.isArray(candidate.body)
  ) {
    return false;
  }

  const envelope = candidate.body as Record<string, unknown>;
  const payload = envelope.error;

  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
    return false;
  }

  const error = payload as Record<string, unknown>;

  if (typeof error.code !== 'string' || typeof error.message !== 'string') {
    return false;
  }

  if (error.details === undefined) {
    return true;
  }

  if (!Array.isArray(error.details)) {
    return false;
  }

  return error.details.every((detail) => {
    if (typeof detail !== 'object' || detail === null) {
      return false;
    }

    const item = detail as Record<string, unknown>;
    return typeof item.field === 'string' && typeof item.message === 'string';
  });
}

// === ARCHIVO: src/core/errors/ProductValidationError.ts ===
/** Detalle de una regla de validación incumplida sobre un campo del producto. */
export interface ProductValidationErrorDetail {
  field: string;
  message: string;
}

const DEFAULT_VALIDATION_MESSAGE = 'La validación del producto falló.';
const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

/**
 * Error de dominio para entradas que violan las invariantes del catálogo.
 *
 * No conoce Express ni el almacenamiento: transporta únicamente el mensaje
 * seguro y la lista de campos inválidos. El mapeo a HTTP corresponde al borde
 * de la aplicación.
 */
export class ProductValidationError extends Error {
  readonly code = VALIDATION_ERROR_CODE;
  readonly details: readonly ProductValidationErrorDetail[];

  constructor(
    message: string,
    details?: readonly ProductValidationErrorDetail[],
  );
  constructor(details: readonly ProductValidationErrorDetail[]);
  constructor(
    messageOrDetails: string | readonly ProductValidationErrorDetail[],
    details: readonly ProductValidationErrorDetail[] = [],
  ) {
    const message =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : DEFAULT_VALIDATION_MESSAGE;

    super(message);

    this.name = 'ProductValidationError';
    Object.setPrototypeOf(this, new.target.prototype);

    const source =
      typeof messageOrDetails === 'string' ? details : messageOrDetails;

    this.details = source.map((detail) => ({
      field: detail.field,
      message: detail.message,
    }));

    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, ProductValidationError);
    }
  }
}

/**
 * Type guard tolerante a errores recreados en otro contexto de módulo.
 * El nombre estable permite reconocer la causa sin acoplar al constructor.
 */
export function isProductValidationError(
  value: unknown,
): value is ProductValidationError {
  if (value instanceof ProductValidationError) {
    return true;
  }

  return value instanceof Error && value.name === 'ProductValidationError';
}

// === ARCHIVO: src/core/errors/ProductNotFoundError.ts ===
/**
 * Error de dominio que indica que un producto solicitado no existe.
 *
 * Pertenece al núcleo: la capa de casos de uso lo lanza cuando una operación
 * por identificador no encuentra el agregado, y el adaptador HTTP lo traduce
 * a una respuesta 404 sin conocer detalles de persistencia.
 */
export class ProductNotFoundError extends Error {
  /** Identificador buscado, conservado para trazabilidad y diagnóstico. */
  public readonly productId: string;

  constructor(productId: string) {
    super(`No existe ningún producto con el identificador "${productId}".`);

    this.name = 'ProductNotFoundError';
    this.productId = productId;

    // Necesario al extender Error en ES2022 con herencia nativa para que
    // instanceof siga funcionando si el consumidor compila hacia un target
    // que no preserva la cadena de prototipos de clases derivadas.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/core/errors/DuplicateSkuError.ts ===
/**
 * Error de dominio que señala una violación de unicidad del SKU.
 *
 * El servicio de catálogo lo emite antes de persistir cuando el repositorio
 * ya contiene otro producto con el mismo SKU normalizado. El adaptador de
 * salida HTTP lo convierte en una respuesta de conflicto.
 */
export class DuplicateSkuError extends Error {
  /** SKU canónico que entra en conflicto con un producto existente. */
  public readonly sku: string;

  constructor(sku: string) {
    super(`Ya existe un producto registrado con el SKU "${sku}".`);

    this.name = 'DuplicateSkuError';
    this.sku = sku;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/core/ports/ProductValidatorPort.ts ===
import type { CreateProductInput } from '../models/CreateProductInput';
import type { UpdateProductInput } from '../models/UpdateProductInput';
import type { ValidatedProductInput } from '../models/ValidatedProductInput';
import type { ValidatedProductUpdate } from '../models/ValidatedProductUpdate';

/**
 * Puerto de validación de entradas de producto.
 *
 * Define la frontera entre los casos de uso y la implementación concreta de
 * las invariantes del catálogo. El núcleo depende únicamente de este
 * contrato: las entradas crudas se reciben como tipos de transporte y solo
 * se devuelven datos normalizados cuando todas las reglas se cumplen.
 *
 * Las implementaciones deben lanzar ProductValidationError con detalles por
 * campo cuando la entrada no es válida, y no deben depender de Express ni
 * del mecanismo de persistencia.
 */
export interface ProductValidatorPort {
  /**
   * Valida un alta completa y devuelve la entrada normalizada lista para
   * que el caso de uso construya el agregado.
   */
  validateCreate(input: CreateProductInput): ValidatedProductInput;

  /**
   * Valida una actualización parcial: exige al menos un campo modificable y
   * normaliza únicamente los campos presentes.
   */
  validateUpdate(input: UpdateProductInput): ValidatedProductUpdate;

  /**
   * Verifica que el identificador de ruta sea utilizable por el dominio y
   * devuelve su forma canónica, o lanza un error de validación si no lo es.
   */
  validateId(id: string): string;
}

// === ARCHIVO: src/core/ports/ProductRepository.ts ===
import type { Product } from '../models/Product';

/**
 * Puerto de persistencia del catálogo de productos.
 *
 * El núcleo define este contrato y los adaptadores de salida lo implementan.
 * Cualquier implementación debe aislar su estado interno devolviendo copias
 * defensivas, y no debe aplicar reglas de negocio: la validación, la
 * normalización y los invariantes son responsabilidad de los casos de uso.
 *
 * La semántica de ausencia es explícita para que los casos de uso puedan
 * traducirla al error de dominio correspondiente sin adivinar: las consultas
 * por id o SKU devuelven null y la actualización devuelve null cuando el id
 * no existe.
 */
export interface ProductRepository {
  /** Persiste un producto nuevo y devuelve su representación almacenada. */
  save(product: Product): Promise<Product>;

  /** Busca por identidad. Devuelve null cuando el id no existe. */
  findById(id: string): Promise<Product | null>;

  /** Busca por SKU exacto. Devuelve null cuando el SKU no existe. */
  findBySku(sku: string): Promise<Product | null>;

  /** Devuelve todos los productos almacenados, cada uno como copia independiente. */
  findAll(): Promise<Product[]>;

  /**
   * Reemplaza el producto con la misma identidad.
   * Devuelve null cuando el id no está registrado.
   */
  update(product: Product): Promise<Product | null>;

  /**
   * Elimina el producto por identidad.
   * Devuelve false cuando no había nada que eliminar y true si se eliminó.
   */
  delete(id: string): Promise<boolean>;
}

// === ARCHIVO: src/core/ports/ProductCatalogPort.ts ===
import type { CreateProductInput } from '../models/CreateProductInput';
import type { Product } from '../models/Product';
import type { UpdateProductInput } from '../models/UpdateProductInput';

/**
 * Puerto de entrada que expone los casos de uso del catálogo de productos.
 *
 * Los adaptadores de entrada, como el controlador HTTP, dependen únicamente
 * de esta abstracción y nunca de la implementación concreta del caso de uso.
 * Las entradas externas llegan con el contrato de transporte y ya validadas
 * estructuralmente; las reglas de negocio se aplican dentro del núcleo.
 *
 * Los errores de dominio se propagan sin traducir: la conversión a respuestas
 * HTTP pertenece al borde de la aplicación, de modo que el mismo puerto puede
 * consumirse desde otros transportes sin cambios.
 */
export interface ProductCatalogPort {
  /**
   * Valida la entrada, genera identidad y marcas temporales, impide SKU
   * duplicados y registra el alta. Devuelve el producto creado.
   */
  create(input: CreateProductInput): Promise<Product>;

  /** Devuelve el catálogo completo. */
  list(): Promise<Product[]>;

  /**
   * Recupera un producto por id.
   * Lanza ProductNotFoundError cuando no existe y ProductValidationError
   * cuando el identificador es inválido.
   */
  getById(id: string): Promise<Product>;

  /**
   * Aplica una actualización parcial conservando identidad y fecha de
   * creación, y renueva la fecha de modificación.
   * Lanza ProductNotFoundError cuando el id no existe.
   */
  update(id: string, input: UpdateProductInput): Promise<Product>;

  /**
   * Elimina un producto por id.
   * Lanza ProductNotFoundError cuando no existe.
   */
  delete(id: string): Promise<void>;
}

// === ARCHIVO: src/adapters/inbound/http/errorHandler.ts ===
import type {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';

import { ProductErrorMapper } from '../../../core/errors/ProductErrorMapper';
import type { HttpErrorResponse } from '../../../core/models/HttpErrorResponse';

/**
 * Crea el middleware terminal de errores de Express.
 *
 * La traducción de cada excepción pertenece al núcleo; este adaptador solo
 * transfiere el estado y el cuerpo ya normalizados a la respuesta HTTP.
 */
export function createErrorHandler(
  mapper: ProductErrorMapper = new ProductErrorMapper(),
): RequestHandler {
  return (
    error: unknown,
    _request: Request,
    response: Response,
    next: NextFunction,
  ): void => {
    if (response.headersSent) {
      next(error);
      return;
    }

    const mapped: HttpErrorResponse = mapper.toHttpError(error);

    response.status(mapped.status).json(mapped.body);
  };
}

export const errorHandler: RequestHandler = createErrorHandler();

export default errorHandler;

// === ARCHIVO: src/main.ts ===
import { startServer } from './server';

/**
 * Punto de entrada del proceso.
 *
 * El servidor se crea en server.ts y aquí únicamente se conectan las señales
 * del sistema operativo con un cierre ordenado. Ninguna dependencia externa se
 * abre en este archivo: el catálogo usa memoria y el proceso queda escuchando
 * inmediatamente después del arranque.
 */
const server = startServer();
let shuttingDown = false;

function shutdown(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`Received ${signal}. Closing the HTTP server...`);

  server.close((error) => {
    if (error) {
      console.error('The HTTP server could not be closed cleanly:', error);
      process.exitCode = 1;
      return;
    }

    console.log('HTTP server closed.');
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// === ARCHIVO: src/app.ts ===
import express, { Router, type Express } from 'express';

import { ProductController } from './adapters/inbound/catalog/ProductController';
import { errorHandler } from './adapters/inbound/http/errorHandler';
import { InMemoryProductRepository } from './adapters/outbound/persistence/InMemoryProductRepository';
import { ProductErrorMapper } from './core/errors/ProductErrorMapper';
import { ProductService } from './core/services/ProductService';
import { ProductValidator } from './core/validation/ProductValidator';

/** Prefijo público del recurso; las rutas de colección e item las registra el adaptador de entrada. */
export const PRODUCTS_BASE_PATH = '/api/products';

/**
 * Composición de la aplicación: ensambla el núcleo con sus adaptadores y monta
 * el router del catálogo. La lógica HTTP vive en el adaptador de entrada; este
 * archivo solo conecta piezas. Cada llamada crea estado independiente para que
 * cada suite de pruebas reciba su propio repositorio en memoria.
 */
export function createApp(): Express {
  const validator = new ProductValidator();
  const repository = new InMemoryProductRepository();
  const catalog = new ProductService(validator, repository);
  const errorMapper = new ProductErrorMapper();

  const app = express();

  app.disable('x-powered-by');
  app.use(express.json());

  const catalogRouter = Router();
  new ProductController(catalog).registerRoutes(catalogRouter);
  app.use(PRODUCTS_BASE_PATH, catalogRouter);

  // Debe ser el último middleware: recibe tanto errores de dominio como los
  // producidos por express.json() cuando el cuerpo no es JSON válido.
  app.use(errorHandler(errorMapper));

  return app;
}

/** Instancia lista para consumidores que prefieren importar la aplicación directamente. */
export const app = createApp();

export default app;

// === ARCHIVO: src/server.ts ===
import { createServer, type Server } from 'node:http';

import { createApp } from './app';

const DEFAULT_PORT = 3000;
const MAX_PORT = 65535;

/**
 * Resuelve el puerto sin hacer obligatorio el entorno. Un valor ausente o
 * inválido nunca impide arrancar: se informa por consola y se usa el puerto
 * local del contrato.
 */
export function resolvePort(rawValue: string | undefined = process.env.PORT): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawValue);
  const isValid =
    Number.isInteger(parsedPort) && parsedPort >= 0 && parsedPort <= MAX_PORT;

  if (!isValid) {
    console.warn(`Invalid PORT value "${rawValue}". Using ${DEFAULT_PORT}.`);
    return DEFAULT_PORT;
  }

  return parsedPort;
}

/**
 * Crea y arranca el servidor HTTP. No espera conexiones a bases de datos,
 * brokers ni otros servicios: la aplicación puede quedar escuchando aunque
 * esas integraciones no estén disponibles en el entorno local.
 */
export function startServer(port: number = resolvePort()): Server {
  const server = createServer(createApp());

  server.on('error', (error: NodeJS.ErrnoException) => {
    console.error(`HTTP server error${error.code ? ` (${error.code})` : ''}:`, error.message);

    if (error.code === 'EADDRINUSE' || error.code === 'EACCES') {
      process.exitCode = 1;
    }
  });

  server.listen(port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(
      'Product catalog API listening on http://localhost:' + listeningPort,
    );
  });

  return server;
}
```
