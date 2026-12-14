/**
 * Estado contractual del ciclo de vida de un producto del catálogo.
 *
 * Se modela como unión de literales en lugar de enum para que los valores
 * serializados sean autoexplicativos y comparables sin importar el runtime.
 */
export const ESTADOS_PRODUCTO = ['ACTIVO', 'INACTIVO', 'AGOTADO'] as const;

export type Estado = (typeof ESTADOS_PRODUCTO)[number];

/** Estado inicial que recibe todo producto dado de alta con stock disponible. */
export const ESTADO_POR_DEFECTO: Estado = 'ACTIVO';

/** Type guard para validar valores que llegan desde fuera del núcleo. */
export function esEstado(value: unknown): value is Estado {
  return (
    typeof value === 'string' &&
    (ESTADOS_PRODUCTO as readonly string[]).includes(value)
  );
}

/**
 * Deriva el estado operativo a partir del inventario disponible.
 * Un producto sin stock queda AGOTADO aunque siga publicado en el catálogo.
 */
export function derivarEstado(stock: number, activo = true): Estado {
  if (!activo) {
    return 'INACTIVO';
  }

  return stock > 0 ? 'ACTIVO' : 'AGOTADO';
}

/** Representación legible para mensajes y documentación del contrato. */
export function estadoLegible(estado: Estado): string {
  switch (estado) {
    case 'ACTIVO':
      return 'Producto disponible para la venta';
    case 'INACTIVO':
      return 'Producto retirado temporalmente del catálogo';
    case 'AGOTADO':
      return 'Producto sin existencias disponibles';
    default: {
      const exhaustivo: never = estado;
      return exhaustivo;
    }
  }
}