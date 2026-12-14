import { createServer, type Server } from 'node:http';

import { createApp } from './app';

const DEFAULT_PORT = 3000;
const MAX_PORT = 65535;

/**
 * Resuelve el puerto sin hacer obligatorio el entorno. Un valor ausente o
 * inválido nunca impide arrancar: se informa por consola y se usa el puerto
 * local del contrato.
 */
export function resolvePort(rawValue: string | undefined = process.env.PORT): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawValue);
  const isValid =
    Number.isInteger(parsedPort) && parsedPort >= 0 && parsedPort <= MAX_PORT;

  if (!isValid) {
    console.warn(`Invalid PORT value "${rawValue}". Using ${DEFAULT_PORT}.`);
    return DEFAULT_PORT;
  }

  return parsedPort;
}

/**
 * Crea y arranca el servidor HTTP. No espera conexiones a bases de datos,
 * brokers ni otros servicios: la aplicación puede quedar escuchando aunque
 * esas integraciones no estén disponibles en el entorno local.
 */
export function startServer(port: number = resolvePort()): Server {
  const server = createServer(createApp());

  server.on('error', (error: NodeJS.ErrnoException) => {
    console.error(`HTTP server error${error.code ? ` (${error.code})` : ''}:`, error.message);

    if (error.code === 'EADDRINUSE' || error.code === 'EACCES') {
      process.exitCode = 1;
    }
  });

  server.listen(port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(
      'Product catalog API listening on http://localhost:' + listeningPort,
    );
  });

  return server;
}