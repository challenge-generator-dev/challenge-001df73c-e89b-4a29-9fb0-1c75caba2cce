/**
 * Error de dominio que indica que un producto solicitado no existe.
 *
 * Pertenece al núcleo: la capa de casos de uso lo lanza cuando una operación
 * por identificador no encuentra el agregado, y el adaptador HTTP lo traduce
 * a una respuesta 404 sin conocer detalles de persistencia.
 */
export class ProductNotFoundError extends Error {
  /** Identificador buscado, conservado para trazabilidad y diagnóstico. */
  public readonly productId: string;

  constructor(productId: string) {
    super(`No existe ningún producto con el identificador "${productId}".`);

    this.name = 'ProductNotFoundError';
    this.productId = productId;

    // Necesario al extender Error en ES2022 con herencia nativa para que
    // instanceof siga funcionando si el consumidor compila hacia un target
    // que no preserva la cadena de prototipos de clases derivadas.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}