/**
 * Serve os remotes de produção como arquivos estáticos, um por porta, no lugar
 * de uma CDN. Não compila nada: entrega o que o build deixou em disco.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REMOTES } from '../federation/config/remotes.mjs';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);

// A demonstração só existe em desenvolvimento, então não entra aqui.
for (const key of ['loja', 'fidelidade']) {
  const { name, port } = REMOTES[key];
  const root = path.join(projectRoot, 'build', 'federation', key);

  if (!existsSync(root)) {
    console.warn(`[${key}] sem build em ${root}; porta ${port} fechada.`);
    continue;
  }

  http
    .createServer((request, response) => {
      const { pathname } = new URL(request.url, 'http://localhost');
      const file = path.join(root, pathname);
      const found =
        file.startsWith(root + path.sep) &&
        existsSync(file) &&
        statSync(file).isFile();

      console.log(`[${key}] ${found ? 200 : 404} ${pathname}`);

      if (!found) {
        response.writeHead(404).end();
        return;
      }

      response.writeHead(200, {
        'Content-Type': file.endsWith('.json')
          ? 'application/json'
          : 'application/javascript',
        'Content-Length': statSync(file).size,
        // Os nomes dos chunks não mudam entre builds: nada de cache no caminho.
        'Cache-Control': 'no-store',
      });
      createReadStream(file).pipe(response);
    })
    .listen(port, '127.0.0.1', () => {
      console.log(`[${key}] ${name} em http://localhost:${port}`);
    });
}
