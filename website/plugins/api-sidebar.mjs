import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function listApiNamespaces(apiRoot = fileURLToPath(new URL('../../docs/api/', import.meta.url))) {
  // Sync removes obsolete pages but can leave the old namespace directory in a working checkout.
  return readdirSync(apiRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(path.join(apiRoot, entry.name, 'index.md')))
    .map((entry) => entry.name)
    .sort();
}
