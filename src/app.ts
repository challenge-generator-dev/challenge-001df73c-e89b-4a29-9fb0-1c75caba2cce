import express, { Router, type Express } from 'express';

import { ProductController } from './adapters/inbound/catalog/ProductController';
import { errorHandler } from './adapters/inbound/http/errorHandler';
import { InMemoryProductRepository } from './adapters/outbound/persistence/InMemoryProductRepository';
import { ProductErrorMapper } from './core/errors/ProductErrorMapper';
import { ProductService } from './core/services/ProductService';
import { ProductValidator } from './core/validation/ProductValidator';

/** Prefijo público del recurso; las rutas de colección e item las registra el adaptador de entrada. */
export const PRODUCTS_BASE_PATH = '/api/products';

/**
 * Composición de la aplicación: ensambla el núcleo con sus adaptadores y monta
 * el router del catálogo. La lógica HTTP vive en el adaptador de entrada; este
 * archivo solo conecta piezas. Cada llamada crea estado independiente para que
 * cada suite de pruebas reciba su propio repositorio en memoria.
 */
export function createApp(): Express {
  const validator = new ProductValidator();
  const repository = new InMemoryProductRepository();
  const catalog = new ProductService(validator, repository);
  const errorMapper = new ProductErrorMapper();

  const app = express();

  app.disable('x-powered-by');
  app.use(express.json());

  const catalogRouter = Router();
  new ProductController(catalog).registerRoutes(catalogRouter);
  app.use(PRODUCTS_BASE_PATH, catalogRouter);

  // Debe ser el último middleware: recibe tanto errores de dominio como los
  // producidos por express.json() cuando el cuerpo no es JSON válido.
  app.use(errorHandler(errorMapper));

  return app;
}

/** Instancia lista para consumidores que prefieren importar la aplicación directamente. */
export const app = createApp();

export default app;