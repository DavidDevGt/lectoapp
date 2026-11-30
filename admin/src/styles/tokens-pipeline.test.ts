import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { REPO_ROOT, buildOutputs, readSource } from '../../scripts/build-tokens.mjs';

/**
 * Garantiza que la fuente única `contracts/design-tokens.json` y los archivos
 * generados de cada superficie (admin, mobile, portfolio) no se separen.
 *
 * Sin esto, "fuente única" es solo una intención: alguien edita `tokens.css` o
 * `colors.ts` a mano y los tres productos dejan de verse como la misma marca.
 */

const normalize = (text: string): string => text.replace(/\r\n/g, '\n');

describe('pipeline de tokens', () => {
  const outputs = buildOutputs(readSource());

  it('genera los cuatro archivos esperados', () => {
    expect(outputs.map((o) => o.path).sort()).toEqual([
      'admin/src/styles/tokens.css',
      'admin/src/styles/tokens.generated.ts',
      'mobile/src/theme/tokens.generated.ts',
      'portfolio/styles/tokens.css',
    ]);
  });

  it.each(outputs.map((o) => [o.path, o.content]))(
    '%s coincide con lo generado desde contracts/design-tokens.json',
    (path, content) => {
      const onDisk = normalize(readFileSync(resolve(REPO_ROOT, path), 'utf-8'));
      expect(onDisk, `${path} está desactualizado: corre \`pnpm tokens:build\` en admin/`).toBe(content);
    },
  );

  it('cada archivo generado declara que no se edita a mano', () => {
    for (const { path, content } of outputs) {
      expect(content, path).toContain('GENERADO por admin/scripts/build-tokens.mjs');
    }
  });
});

/**
 * Colores sueltos en el portfolio. Es un sitio estático sin build ni tests
 * propios, así que su guardia vive aquí, donde corre CI.
 * Los literales solo pueden vivir en la capa de tokens (`portfolio/styles/tokens.css`).
 */
const PORTFOLIO = resolve(REPO_ROOT, 'portfolio');
// "(?<![&\w])" descarta entidades HTML como &#9989;
const HEX = /(?<![&\w])#[0-9a-f]{3,8}\b/gi;
const RGB = /\brgba?\s*\(/gi;
// Los anclajes internos (href="#inicio") no son colores.
const ANCHOR = /(href|data-target)="#[^"]*"/g;

function listFiles(dir: string, extensions: string[]): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (entry === 'node_modules') return [];
    if (statSync(full).isDirectory()) return listFiles(full, extensions);
    return extensions.some((ext) => full.endsWith(ext)) ? [full] : [];
  });
}

describe('sistema de color del portfolio', () => {
  it('no deja colores literales fuera de tokens.css', () => {
    const files = listFiles(PORTFOLIO, ['.css', '.html', '.js']).filter(
      (file) => relative(PORTFOLIO, file).replace(/\\/g, '/') !== 'styles/tokens.css',
    );
    expect(files.length).toBeGreaterThan(0);

    const offenders: string[] = [];
    for (const file of files) {
      const rel = relative(REPO_ROOT, file).replace(/\\/g, '/');
      normalize(readFileSync(file, 'utf-8'))
        .split('\n')
        .forEach((line, index) => {
          const clean = line.replace(ANCHOR, '');
          for (const pattern of [HEX, RGB]) {
            pattern.lastIndex = 0;
            if (pattern.test(clean)) offenders.push(`${rel}:${index + 1} → ${line.trim()}`);
          }
        });
    }
    expect(offenders).toEqual([]);
  });

  it('main.css no redefine variables de tokens.css', () => {
    const css = readFileSync(join(PORTFOLIO, 'styles/main.css'), 'utf-8');
    expect(css).not.toMatch(/:root\s*\{/);
  });
});
