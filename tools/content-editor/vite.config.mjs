// `npm run editor` — serves the editor locally and exposes the site's JSON files read-only at /data/<name>.json.
// It never writes to disk: you download updated JSON and copy it into src/data yourself.
import { defineConfig } from 'vite';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = resolve(here, '../../src/data');

export default defineConfig({
  root: here,
  base: './',
  server: { port: 5174, open: true, host: '127.0.0.1' },
  plugins: [{
    name: 'serve-content-json',
    configureServer(server) {
      server.middlewares.use('/data/', (req, res, next) => {
        const name = (req.url || '').replace(/^\//, '').split('?')[0];
        if (!/^[a-z]+\.json$/.test(name) || !existsSync(resolve(dataDir, name))) return next();
        res.setHeader('Content-Type', 'application/json');
        res.end(readFileSync(resolve(dataDir, name)));
      });
    },
  }],
});
