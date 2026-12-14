// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response, Router } from 'express';

import type { CreateProductInput } from '../../../core/models/CreateProductInput';
import type { UpdateProductInput } from '../../../core/models/UpdateProductInput';
import type { ProductCatalogPort } from '../../../core/ports/ProductCatalogPort';

/**
 * Adaptador HTTP del catálogo. Traduce la petición al puerto de entrada y
 * deja que el middleware central de Express construya los errores externos.
 */
export class ProductController {
  constructor(private readonly catalog: ProductCatalogPort) {}

  registerRoutes(router: Router): void {
    router.post('/products', (req, res, next) => {
      throw new Error('TODO(reto): post');
    });
    router.get('/products', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });
    router.get('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });
    router.put('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): put');
    });
    router.patch('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): patch');
    });
    router.delete('/products/:id', (req, res, next) => {
      throw new Error('TODO(reto): delete');
    });
  }

  async create(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async list(
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async remove(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): remove');
  }
}