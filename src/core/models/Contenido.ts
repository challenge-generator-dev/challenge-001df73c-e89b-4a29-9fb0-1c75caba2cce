import {
  ESTADO_POR_DEFECTO,
  esEstado,
  type Estado,
} from './Estado';

/**
 * Envoltorio contractual genérico para contenido entregado por el núcleo.
 *
 * Permite adjuntar el estado operativo y una marca temporal sin acoplar el
 * contrato HTTP de Product a metadatos que solo interesan a algunos
 * consumidores. El parámetro por defecto mantiene usable el tipo desnudo.
 */
export interface Contenido<T = unknown> {
  readonly estado: Estado;
  readonly datos: T;
  readonly generadoEn: string;
}

export interface ContenidoOptions {
  readonly estado?: Estado;
  readonly generadoEn?: string;
}

/** Fábrica que centraliza los valores por defecto del envoltorio. */
export function crearContenido<T>(
  datos: T,
  options: ContenidoOptions = {},
): Contenido<T> {
  const estado = options.estado ?? ESTADO_POR_DEFECTO;

  if (!esEstado(estado)) {
    throw new TypeError(`Estado de contenido no soportado: ${String(estado)}`);
  }

  return {
    estado,
    datos,
    generadoEn: options.generadoEn ?? new Date().toISOString(),
  };
}

/**
 * Transforma el payload conservando los metadatos del contenido original.
 * Es útil para proyectar un agregado de dominio a su representación pública.
 */
export function mapearContenido<T, R>(
  contenido: Contenido<T>,
  transform: (datos: T) => R,
): Contenido<R> {
  return {
    estado: contenido.estado,
    datos: transform(contenido.datos),
    generadoEn: contenido.generadoEn,
  };
}

/** Verificación estructural del envoltorio cuando cruza un límite externo. */
export function esContenido(value: unknown): value is Contenido<unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    esEstado(candidate.estado) &&
    'datos' in candidate &&
    typeof candidate.generadoEn === 'string'
  );
}