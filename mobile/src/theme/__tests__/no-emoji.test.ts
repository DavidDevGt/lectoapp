import { readdirSync, readFileSync, statSync } from 'fs';
import { join, relative, resolve } from 'path';

/**
 * La identidad Margen no usa emoji como señal (ni de nivel ni de estado): dependen
 * del dispositivo y no son accesibles como señal única. Los iconos son SVG propios
 * y los marcadores simples (check, flecha) también.
 */

const SRC = resolve(__dirname, '..', '..');
const PICTOGRAPH = /\p{Extended_Pictographic}|[✓✔✕✖→←▲▼]/u;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return entry === '__tests__' ? [] : walk(full);
    return /\.(ts|tsx)$/.test(full) && !/\.test\./.test(full) ? [full] : [];
  });
}

describe('identidad Margen en la app móvil', () => {
  it('no deja emoji ni pictogramas de texto en el código de la interfaz', () => {
    const offenders: string[] = [];
    for (const file of walk(SRC)) {
      const rel = `mobile/src/${relative(SRC, file).replace(/\\/g, '/')}`;
      readFileSync(file, 'utf-8')
        .split(/\r?\n/)
        .forEach((line, index) => {
          if (PICTOGRAPH.test(line)) offenders.push(`${rel}:${index + 1}`);
        });
    }
    expect(offenders).toEqual([]);
  });
});
