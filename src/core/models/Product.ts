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