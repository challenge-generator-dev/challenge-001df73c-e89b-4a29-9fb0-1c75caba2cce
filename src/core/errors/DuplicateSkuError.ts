/**
 * Error de dominio que señala una violación de unicidad del SKU.
 *
 * El servicio de catálogo lo emite antes de persistir cuando el repositorio
 * ya contiene otro producto con el mismo SKU normalizado. El adaptador de
 * salida HTTP lo convierte en una respuesta de conflicto.
 */
export class DuplicateSkuError extends Error {
  /** SKU canónico que entra en conflicto con un producto existente. */
  public readonly sku: string;

  constructor(sku: string) {
    super(`Ya existe un producto registrado con el SKU "${sku}".`);

    this.name = 'DuplicateSkuError';
    this.sku = sku;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}