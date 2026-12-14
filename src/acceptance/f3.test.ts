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