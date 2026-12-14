import type { CreateProductInput } from '../models/CreateProductInput';
import type { UpdateProductInput } from '../models/UpdateProductInput';
import type { ValidatedProductInput } from '../models/ValidatedProductInput';
import type { ValidatedProductUpdate } from '../models/ValidatedProductUpdate';

/**
 * Puerto de validación de entradas de producto.
 *
 * Define la frontera entre los casos de uso y la implementación concreta de
 * las invariantes del catálogo. El núcleo depende únicamente de este
 * contrato: las entradas crudas se reciben como tipos de transporte y solo
 * se devuelven datos normalizados cuando todas las reglas se cumplen.
 *
 * Las implementaciones deben lanzar ProductValidationError con detalles por
 * campo cuando la entrada no es válida, y no deben depender de Express ni
 * del mecanismo de persistencia.
 */
export interface ProductValidatorPort {
  /**
   * Valida un alta completa y devuelve la entrada normalizada lista para
   * que el caso de uso construya el agregado.
   */
  validateCreate(input: CreateProductInput): ValidatedProductInput;

  /**
   * Valida una actualización parcial: exige al menos un campo modificable y
   * normaliza únicamente los campos presentes.
   */
  validateUpdate(input: UpdateProductInput): ValidatedProductUpdate;

  /**
   * Verifica que el identificador de ruta sea utilizable por el dominio y
   * devuelve su forma canónica, o lanza un error de validación si no lo es.
   */
  validateId(id: string): string;
}