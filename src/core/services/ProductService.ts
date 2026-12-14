// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import { DuplicateSkuError } from '../errors/DuplicateSkuError';
import { ProductNotFoundError } from '../errors/ProductNotFoundError';
import type { CreateProductInput } from '../models/CreateProductInput';
import { buildProduct } from '../models/Product';
import type { Product } from '../models/Product';
import { toUpdateProductInput } from '../models/UpdateProductInput';
import type { UpdateProductInput } from '../models/UpdateProductInput';
import type { ProductCatalogPort } from '../ports/ProductCatalogPort';
import type { ProductRepository } from '../ports/ProductRepository';
import type { ProductValidatorPort } from '../ports/ProductValidatorPort';

/**
 * Caso de uso del catálogo. Coordina validación, reglas de unicidad y
 * persistencia sin conocer el transporte HTTP ni el adaptador concreto.
 */
export class ProductService implements ProductCatalogPort {
  private readonly validator: ProductValidatorPort;
  private readonly repository: ProductRepository;

  constructor(
    first: ProductValidatorPort | ProductRepository,
    second: ProductRepository | ProductValidatorPort,
  ) {
    const primeroEsValidador =
      typeof (first as ProductValidatorPort).validateCreate === 'function';

    if (primeroEsValidador) {
      this.validator = first as ProductValidatorPort;
      this.repository = second as ProductRepository;
    } else {
      this.validator = second as ProductValidatorPort;
      this.repository = first as ProductRepository;
    }
  }

  async create(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}