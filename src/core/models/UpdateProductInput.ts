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