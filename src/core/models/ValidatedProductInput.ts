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