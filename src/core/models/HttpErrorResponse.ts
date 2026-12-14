/**
 * Detalle de validación asociado a un campo concreto del payload.
 * El cliente puede usarlo para señalar el input que debe corregir.
 */
export interface HttpErrorDetail {
  field: string;
  message: string;
}

/**
 * Cuerpo uniforme de error expuesto por la API.
 *
 * El núcleo nunca publica stack traces ni mensajes internos: code permite
 * decidir de forma programática y message ofrece una explicación segura.
 */
export interface HttpErrorPayload {
  code: string;
  message: string;
  details?: HttpErrorDetail[];
}

/** Sobre del contrato: toda respuesta de error cuelga de la clave error. */
export interface HttpErrorEnvelope {
  error: HttpErrorPayload;
}

/**
 * Respuesta ya traducida, lista para que el adaptador HTTP fije el status y
 * serialice el body sin conocer la causa original del fallo.
 */
export interface HttpErrorResponse {
  status: number;
  body: HttpErrorEnvelope;
}

/** Construye el sobre uniforme copiando los detalles para evitar mutaciones. */
export function buildHttpErrorResponse(
  status: number,
  code: string,
  message: string,
  details?: readonly HttpErrorDetail[],
): HttpErrorResponse {
  const payload: HttpErrorPayload = { code, message };

  if (details !== undefined && details.length > 0) {
    payload.details = details.map((detail) => ({
      field: detail.field,
      message: detail.message,
    }));
  }

  return {
    status,
    body: { error: payload },
  };
}

/** Verificación estructural usada en pruebas y límites del adaptador HTTP. */
export function isHttpErrorResponse(value: unknown): value is HttpErrorResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (typeof candidate.status !== 'number' || !Number.isInteger(candidate.status)) {
    return false;
  }

  if (
    typeof candidate.body !== 'object' ||
    candidate.body === null ||
    Array.isArray(candidate.body)
  ) {
    return false;
  }

  const envelope = candidate.body as Record<string, unknown>;
  const payload = envelope.error;

  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
    return false;
  }

  const error = payload as Record<string, unknown>;

  if (typeof error.code !== 'string' || typeof error.message !== 'string') {
    return false;
  }

  if (error.details === undefined) {
    return true;
  }

  if (!Array.isArray(error.details)) {
    return false;
  }

  return error.details.every((detail) => {
    if (typeof detail !== 'object' || detail === null) {
      return false;
    }

    const item = detail as Record<string, unknown>;
    return typeof item.field === 'string' && typeof item.message === 'string';
  });
}