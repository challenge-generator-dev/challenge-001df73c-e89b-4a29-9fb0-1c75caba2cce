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