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