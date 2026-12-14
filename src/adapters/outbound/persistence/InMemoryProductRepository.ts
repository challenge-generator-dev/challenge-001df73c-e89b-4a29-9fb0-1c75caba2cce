// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { cloneProduct } from '../../../core/models/Product';
import type { Product } from '../../../core/models/Product';
import type { ProductRepository } from '../../../core/ports/ProductRepository';

/**
 * Adaptador de salida que mantiene el catálogo en memoria.
 *
 * Cada instancia posee su propio mapa y todas las lecturas devuelven copias
 * defensivas: un consumidor no puede mutar el estado interno por referencia.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findBySku(sku: string): Promise<Product | null> {
    throw new Error('TODO(reto): findBySku');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async update(product: Product): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<boolean> {
    throw new Error('TODO(reto): delete');
  }
}