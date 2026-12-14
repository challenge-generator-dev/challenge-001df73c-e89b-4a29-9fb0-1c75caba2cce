import { startServer } from './server';

/**
 * Punto de entrada del proceso.
 *
 * El servidor se crea en server.ts y aquí únicamente se conectan las señales
 * del sistema operativo con un cierre ordenado. Ninguna dependencia externa se
 * abre en este archivo: el catálogo usa memoria y el proceso queda escuchando
 * inmediatamente después del arranque.
 */
const server = startServer();
let shuttingDown = false;

function shutdown(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`Received ${signal}. Closing the HTTP server...`);

  server.close((error) => {
    if (error) {
      console.error('The HTTP server could not be closed cleanly:', error);
      process.exitCode = 1;
      return;
    }

    console.log('HTTP server closed.');
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));