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