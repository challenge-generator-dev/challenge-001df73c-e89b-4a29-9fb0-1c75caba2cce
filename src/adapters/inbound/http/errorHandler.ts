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