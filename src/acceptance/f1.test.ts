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