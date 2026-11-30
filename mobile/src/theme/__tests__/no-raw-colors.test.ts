import { readdirSync, readFileSync, statSync } from 'fs';
import { join, relative, resolve } from 'path';

/**
 * Impide colores sueltos en la app móvil.
 *
 * Toda pantalla y componente debe leer sus colores de `src/theme/`, que se genera
 * desde `contracts/design-tokens.json`. Un `#475569` escrito a mano en un
 * componente es justo lo que hace que la app deje de parecerse al resto de la
 * marca sin que ningún test lo note.
 *
 * Quedan fuera la propia capa de tokens (`src/theme/`) y los tests, que citan
 * valores concretos para documentar el contraste.
 */

const SRC = resolve(__dirname, '..', '..');
// "(?<![&\w])" evita falsos positivos con entidades y palabras; "#" + hex de 3 a 8 dígitos.
const HEX = /(?<![&\w])#[0-9a-f]{3,8}\b/gi;
const RGB = /\b(rgba?|hsla?)\s*\(/gi;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return entry === '__tests__' ? [] : walk(full);
    return /\.(ts|tsx)$/.test(full) && !/\.test\./.test(full) ? [full] : [];
  });
}

function isThemeLayer(file: string): boolean {
  return relative(SRC, file).replace(/\\/g, '/').startsWith('theme/');
}

describe('sistema de color de la app móvil', () => {
  it('no deja colores literales fuera de src/theme/', () => {
    const files = walk(SRC).filter((file) => !isThemeLayer(file));
    expect(files.length).toBeGreaterThan(10);

    const offenders: string[] = [];
    for (const file of files) {
      const rel = `mobile/src/${relative(SRC, file).replace(/\\/g, '/')}`;
      readFileSync(file, 'utf-8')
        .split(/\r?\n/)
        .forEach((line, index) => {
          for (const pattern of [HEX, RGB]) {
            pattern.lastIndex = 0;
            if (pattern.test(line)) offenders.push(`${rel}:${index + 1} → ${line.trim()}`);
          }
        });
    }
    expect(offenders).toEqual([]);
  });
});
