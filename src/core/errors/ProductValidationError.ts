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