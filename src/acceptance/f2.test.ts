import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';

import { ProductController } from '../adapters/inbound/catalog/ProductController';
import { InMemoryProductRepository } from '../adapters/outbound/persistence/InMemoryProductRepository';
import { DuplicateSkuError } from '../core/errors/DuplicateSkuError';
import { ProductNotFoundError } from '../core/errors/ProductNotFoundError';
import type { CreateProductInput } from '../core/models/CreateProductInput';
import type { Product } from '../core/models/Product';
import type { ProductCatalogPort } from '../core/ports/ProductCatalogPort';
import type { ProductRepository } from '../core/ports/ProductRepository';
import type { ProductValidatorPort } from '../core/ports/ProductValidatorPort';
import { ProductService } from '../core/services/ProductService';

interface ResponseDouble {
  status: jest.Mock;
  json: jest.Mock;
  send: jest.Mock;
}

function productoDePrueba(overrides: Partial<Product> = {}): Product {
  return {
    id: 'p-1',
    sku: 'SKU-1',
    name: 'Teclado',
    price: 100,
    stock: 5,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function crearValidadorDoble(
  overrides: Record<string, jest.Mock> = {},
): ProductValidatorPort {
  return {
    validateCreate: jest.fn(),
    validateUpdate: jest.fn(),
    validateId: jest.fn((id: string) => id),
    ...overrides,
  } as unknown as ProductValidatorPort;
}

function crearRepositorioDoble(overrides: Record<string, jest.Mock> = {}): {
  repositorio: ProductRepository;
  mocks: {
    save: jest.Mock;
    findById: jest.Mock;
    findBySku: jest.Mock;
    findAll: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
} {
  const mocks = {
    save: jest.fn(),
    findById: jest.fn(),
    findBySku: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    ...overrides,
  };

  return {
    repositorio: mocks as unknown as ProductRepository,
    mocks,
  };
}

function crearCatalogoDoble(overrides: Record<string, jest.Mock> = {}): {
  catalogo: ProductCatalogPort;
  mocks: {
    create: jest.Mock;
    list: jest.Mock;
    getById: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
} {
  const mocks = {
    create: jest.fn(),
    list: jest.fn(),
    getById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    ...overrides,
  };

  return {
    catalogo: mocks as unknown as ProductCatalogPort,
    mocks,
  };
}

function crearRequestDoble(
  params: Record<string, string> = {},
  body?: unknown,
): Request {
  return { params, body } as unknown as Request;
}

function crearResponseDoble(): ResponseDouble {
  const response = {} as ResponseDouble;
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  response.send = jest.fn().mockReturnValue(response);
  return response;
}

function comoResponse(doble: ResponseDouble): Response {
  return doble as unknown as Response;
}

function comoNext(mock: jest.Mock): NextFunction {
  return mock as unknown as NextFunction;
}

interface RutaRegistrada {
  path: string;
  method: string;
}

function obtenerRutas(router: Router): RutaRegistrada[] {
  const capas = (
    router as unknown as {
      stack: Array<{
        route?: { path: string; methods: Record<string, boolean> };
      }>;
    }
  ).stack;

  const rutas: RutaRegistrada[] = [];

  for (const capa of capas) {
    if (!capa.route) {
      continue;
    }

    for (const method of Object.keys(capa.route.methods)) {
      rutas.push({ path: capa.route.path, method });
    }
  }

  return rutas;
}

describe('ProductService', () => {
  it('crea un producto valido y lo persiste', async () => {
    const entrada: CreateProductInput = {
      sku: ' sku-1 ',
      name: ' Teclado ',
      price: 10.126,
      stock: 5,
    };
    const validado = {
      sku: 'SKU-1',
      name: 'Teclado',
      price: 10.13,
      stock: 5,
    };
    const validateCreate = jest.fn().mockReturnValue(validado);
    const findBySku = jest.fn().mockResolvedValue(null);
    const save = jest
      .fn()
      .mockImplementation(async (producto: Product) => producto);
    const servicio = new ProductService(
      crearValidadorDoble({ validateCreate }),
      crearRepositorioDoble({ findBySku, save }).repositorio,
    );

    const resultado = await servicio.create(entrada);

    expect(validateCreate).toHaveBeenCalledWith(entrada);
    expect(findBySku).toHaveBeenCalledWith('SKU-1');
    expect(save).toHaveBeenCalledTimes(1);

    const persistido = save.mock.calls[0][0] as Product;
    expect(persistido).toMatchObject(validado);
    expect(persistido.id).toEqual(expect.any(String));
    expect(persistido.id.length).toBeGreaterThan(0);
    expect(persistido.createdAt).toEqual(expect.any(String));
    expect(persistido.updatedAt).toBe(persistido.createdAt);
    expect(resultado).toBe(persistido);
  });

  it('devuelve un producto existente por id', async () => {
    const producto = productoDePrueba();
    const findById = jest.fn().mockResolvedValue(producto);
    const servicio = new ProductService(
      crearValidadorDoble(),
      crearRepositorioDoble({ findById }).repositorio,
    );

    const resultado = await servicio.getById('p-1');

    expect(findById).toHaveBeenCalledWith('p-1');
    expect(resultado).toBe(producto);
  });

  it('actualiza un producto existente sin alterar su creacion', async () => {
    const existente = productoDePrueba();
    const validateUpdate = jest
      .fn()
      .mockReturnValue({ price: 80, stock: 2 });
    const findById = jest.fn().mockResolvedValue(existente);
    const update = jest
      .fn()
      .mockImplementation(async (producto: Product) => producto);
    const servicio = new ProductService(
      crearValidadorDoble({ validateUpdate }),
      crearRepositorioDoble({ findById, update }).repositorio,
    );
    const cambios = { price: 80, stock: 2 };

    const resultado = await servicio.update('p-1', cambios);

    expect(validateUpdate).toHaveBeenCalledWith(cambios);
    expect(findById).toHaveBeenCalledWith('p-1');
    expect(update).toHaveBeenCalledTimes(1);

    const persistido = update.mock.calls[0][0] as Product;
    expect(persistido.id).toBe(existente.id);
    expect(persistido.createdAt).toBe(existente.createdAt);
    expect(persistido.sku).toBe(existente.sku);
    expect(persistido.name).toBe(existente.name);
    expect(persistido.price).toBe(80);
    expect(persistido.stock).toBe(2);
    expect(persistido.updatedAt).not.toBe(existente.updatedAt);
    expect(resultado).toBe(persistido);
  });

  it('impide crear un sku duplicado', async () => {
    const validateCreate = jest.fn().mockReturnValue({
      sku: 'SKU-1',
      name: 'Teclado',
      price: 100,
      stock: 5,
    });
    const findBySku = jest.fn().mockResolvedValue(productoDePrueba());
    const save = jest.fn();
    const servicio = new ProductService(
      crearValidadorDoble({ validateCreate }),
      crearRepositorioDoble({ findBySku, save }).repositorio,
    );

    await expect(
      servicio.create({
        sku: 'sku-1',
        name: 'Teclado',
        price: 100,
        stock: 5,
      }),
    ).rejects.toBeInstanceOf(DuplicateSkuError);

    expect(findBySku).toHaveBeenCalledWith('SKU-1');
    expect(save).not.toHaveBeenCalled();
  });

  it('informa la eliminacion de un producto inexistente', async () => {
    const findById = jest.fn().mockResolvedValue(null);
    const eliminar = jest.fn();
    const servicio = new ProductService(
      crearValidadorDoble(),
      crearRepositorioDoble({ findById, delete: eliminar }).repositorio,
    );

    await expect(servicio.delete('inexistente')).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );

    expect(findById).toHaveBeenCalledWith('inexistente');
    expect(eliminar).not.toHaveBeenCalled();
  });
});

describe('InMemoryProductRepository', () => {
  it('guarda y recupera productos por id y sku', async () => {
    const repositorio = new InMemoryProductRepository();
    const producto = productoDePrueba();

    await repositorio.save(producto);

    const porId = await repositorio.findById('p-1');
    const porSku = await repositorio.findBySku('SKU-1');
    const todos = await repositorio.findAll();

    expect(porId).toEqual(producto);
    expect(porId).not.toBe(producto);
    expect(porSku).toEqual(producto);
    expect(porSku).not.toBe(producto);
    expect(todos).toEqual([producto]);
  });

  it('mantiene aisladas las instancias del repositorio', async () => {
    const instanciaA = new InMemoryProductRepository();
    const instanciaB = new InMemoryProductRepository();

    await instanciaA.save(productoDePrueba());

    expect(await instanciaB.findAll()).toEqual([]);
    expect(await instanciaA.findAll()).toHaveLength(1);
  });

  it('elimina una sola vez y reporta ids inexistentes', async () => {
    const repositorio = new InMemoryProductRepository();
    await repositorio.save(productoDePrueba());
    await repositorio.save(
      productoDePrueba({ id: 'p-2', sku: 'SKU-2', name: 'Mouse' }),
    );

    expect(await repositorio.delete('p-1')).toBe(true);
    expect(await repositorio.delete('p-1')).toBe(false);

    const restantes = await repositorio.findAll();
    expect(restantes.map((producto) => producto.id)).toEqual(['p-2']);
  });
});

describe('ProductController', () => {
  it('POST de producto valido responde 201', async () => {
    const producto = productoDePrueba();
    const create = jest.fn().mockResolvedValue(producto);
    const { catalogo, mocks } = crearCatalogoDoble({ create });
    const controlador = new ProductController(catalogo);
    const cuerpo: CreateProductInput = {
      sku: 'SKU-1',
      name: 'Teclado',
      price: 100,
      stock: 5,
    };
    const req = crearRequestDoble({}, cuerpo);
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.create(req, comoResponse(res), comoNext(next));

    expect(mocks.create).toHaveBeenCalledWith(cuerpo);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(producto);
    expect(next).not.toHaveBeenCalled();
  });

  it('GET del catalogo responde 200', async () => {
    const productos = [
      productoDePrueba(),
      productoDePrueba({ id: 'p-2', sku: 'SKU-2', name: 'Mouse' }),
    ];
    const list = jest.fn().mockResolvedValue(productos);
    const { catalogo, mocks } = crearCatalogoDoble({ list });
    const controlador = new ProductController(catalogo);
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.list(
      crearRequestDoble(),
      comoResponse(res),
      comoNext(next),
    );

    expect(mocks.list).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(productos);
    expect(next).not.toHaveBeenCalled();
  });

  it('PATCH de producto valido responde 200', async () => {
    const actualizado = productoDePrueba({ price: 90, stock: 3 });
    const update = jest.fn().mockResolvedValue(actualizado);
    const { catalogo, mocks } = crearCatalogoDoble({ update });
    const controlador = new ProductController(catalogo);
    const cambios = { price: 90, stock: 3 };
    const req = crearRequestDoble({ id: 'p-1' }, cambios);
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.update(req, comoResponse(res), comoNext(next));

    expect(mocks.update).toHaveBeenCalledWith('p-1', cambios);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(actualizado);
    expect(next).not.toHaveBeenCalled();
  });

  it('DELETE de producto existente responde 204', async () => {
    const eliminar = jest.fn().mockResolvedValue(undefined);
    const { catalogo, mocks } = crearCatalogoDoble({ delete: eliminar });
    const controlador = new ProductController(catalogo);
    const req = crearRequestDoble({ id: 'p-1' });
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.remove(req, comoResponse(res), comoNext(next));

    expect(mocks.delete).toHaveBeenCalledWith('p-1');
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalledTimes(1);
    expect(res.json).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it('delega al manejador de Express un producto inexistente', async () => {
    const error = new ProductNotFoundError('inexistente');
    const getById = jest.fn().mockRejectedValue(error);
    const { catalogo, mocks } = crearCatalogoDoble({ getById });
    const controlador = new ProductController(catalogo);
    const req = crearRequestDoble({ id: 'inexistente' });
    const res = crearResponseDoble();
    const next = jest.fn();

    await controlador.getById(req, comoResponse(res), comoNext(next));

    expect(mocks.getById).toHaveBeenCalledWith('inexistente');
    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
    expect(res.send).not.toHaveBeenCalled();
  });

  it('registra las rutas REST de coleccion e item', () => {
    const { catalogo } = crearCatalogoDoble();
    const controlador = new ProductController(catalogo);
    const router = Router();

    controlador.registerRoutes(router);

    expect(obtenerRutas(router)).toEqual(
      expect.arrayContaining([
        { path: '/products', method: 'post' },
        { path: '/products', method: 'get' },
        { path: '/products/:id', method: 'get' },
        { path: '/products/:id', method: 'put' },
        { path: '/products/:id', method: 'patch' },
        { path: '/products/:id', method: 'delete' },
      ]),
    );
  });
});