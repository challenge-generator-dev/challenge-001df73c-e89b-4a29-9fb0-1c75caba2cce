import type { CreateProductInput } from '../models/CreateProductInput';
import type { Product } from '../models/Product';
import type { UpdateProductInput } from '../models/UpdateProductInput';

/**
 * Puerto de entrada que expone los casos de uso del catálogo de productos.
 *
 * Los adaptadores de entrada, como el controlador HTTP, dependen únicamente
 * de esta abstracción y nunca de la implementación concreta del caso de uso.
 * Las entradas externas llegan con el contrato de transporte y ya validadas
 * estructuralmente; las reglas de negocio se aplican dentro del núcleo.
 *
 * Los errores de dominio se propagan sin traducir: la conversión a respuestas
 * HTTP pertenece al borde de la aplicación, de modo que el mismo puerto puede
 * consumirse desde otros transportes sin cambios.
 */
export interface ProductCatalogPort {
  /**
   * Valida la entrada, genera identidad y marcas temporales, impide SKU
   * duplicados y registra el alta. Devuelve el producto creado.
   */
  create(input: CreateProductInput): Promise<Product>;

  /** Devuelve el catálogo completo. */
  list(): Promise<Product[]>;

  /**
   * Recupera un producto por id.
   * Lanza ProductNotFoundError cuando no existe y ProductValidationError
   * cuando el identificador es inválido.
   */
  getById(id: string): Promise<Product>;

  /**
   * Aplica una actualización parcial conservando identidad y fecha de
   * creación, y renueva la fecha de modificación.
   * Lanza ProductNotFoundError cuando el id no existe.
   */
  update(id: string, input: UpdateProductInput): Promise<Product>;

  /**
   * Elimina un producto por id.
   * Lanza ProductNotFoundError cuando no existe.
   */
  delete(id: string): Promise<void>;
}