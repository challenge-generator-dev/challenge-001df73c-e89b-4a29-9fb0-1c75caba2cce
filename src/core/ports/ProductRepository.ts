import type { Product } from '../models/Product';

/**
 * Puerto de persistencia del catálogo de productos.
 *
 * El núcleo define este contrato y los adaptadores de salida lo implementan.
 * Cualquier implementación debe aislar su estado interno devolviendo copias
 * defensivas, y no debe aplicar reglas de negocio: la validación, la
 * normalización y los invariantes son responsabilidad de los casos de uso.
 *
 * La semántica de ausencia es explícita para que los casos de uso puedan
 * traducirla al error de dominio correspondiente sin adivinar: las consultas
 * por id o SKU devuelven null y la actualización devuelve null cuando el id
 * no existe.
 */
export interface ProductRepository {
  /** Persiste un producto nuevo y devuelve su representación almacenada. */
  save(product: Product): Promise<Product>;

  /** Busca por identidad. Devuelve null cuando el id no existe. */
  findById(id: string): Promise<Product | null>;

  /** Busca por SKU exacto. Devuelve null cuando el SKU no existe. */
  findBySku(sku: string): Promise<Product | null>;

  /** Devuelve todos los productos almacenados, cada uno como copia independiente. */
  findAll(): Promise<Product[]>;

  /**
   * Reemplaza el producto con la misma identidad.
   * Devuelve null cuando el id no está registrado.
   */
  update(product: Product): Promise<Product | null>;

  /**
   * Elimina el producto por identidad.
   * Devuelve false cuando no había nada que eliminar y true si se eliminó.
   */
  delete(id: string): Promise<boolean>;
}