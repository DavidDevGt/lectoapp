import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Identidad Margen: sin emoji en la UI (iconos SVG lineales o texto) y sin
 * tamaños, pesos ni duraciones de movimiento sueltos en los CSS modules:
 * todo sale de los tokens.
 */

const SRC = resolve(process.cwd(), 'src');
// Pictogramas y flechas/símbolos que se renderizan como emoji.
const EMOJI = /[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]|\u{FE0F}/u;
const FONT_SIZE_LITERAL = /font-size:\s*[\d.]+(px|rem|em)\b/;
const FONT_WEIGHT_LITERAL = /font-weight:\s*(\d+|bold|normal|bolder|lighter)\b/;
const DURATION_LITERAL = /(?<![\w-])[\d.]+m?s\b/;

function walk(dir: string, matcher: (file: string) => boolean): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full, matcher));
    else if (matcher(full)) found.push(full);
  }
  return found;
}

function scan(files: string[], pattern: RegExp, skipLine?: (line: string) => boolean): string[] {
  const offenders: string[] = [];
  for (const file of files) {
    const rel = relative(process.cwd(), file).split(sep).join('/');
    readFileSync(file, 'utf-8')
      .split('\n')
      .forEach((line, index) => {
        if (skipLine?.(line)) return;
        if (pattern.test(line)) offenders.push(`${rel}:${index + 1} → ${line.trim()}`);
      });
  }
  return offenders;
}

const isTokenLayer = (f: string) => /tokens\.(generated\.ts|css|ts)$/.test(f);

describe('identidad Margen', () => {
  it('no deja emoji ni símbolos pictográficos en la UI', () => {
    const files = walk(
      SRC,
      (f) =>
        /\.(tsx|ts|css)$/.test(f) &&
        !f.includes('.test.') &&
        !f.includes('.stories.') &&
        !isTokenLayer(f),
    );
    expect(scan(files, EMOJI)).toEqual([]);
  });

  it('no deja tamaños de fuente literales en los CSS modules', () => {
    const files = walk(SRC, (f) => f.endsWith('.module.css'));
    expect(scan(files, FONT_SIZE_LITERAL)).toEqual([]);
  });

  it('no deja pesos de fuente literales fuera de las declaraciones @font-face', () => {
    const files = walk(SRC, (f) => f.endsWith('.css') && !isTokenLayer(f));
    // index.css declara los pesos reales de los archivos de fuente en @font-face.
    const offenders = scan(files, FONT_WEIGHT_LITERAL).filter((o) => !o.startsWith('src/index.css'));
    expect(offenders).toEqual([]);
  });

  it('no deja duraciones de movimiento literales en los CSS modules', () => {
    const files = walk(SRC, (f) => f.endsWith('.module.css'));
    const offenders = scan(files, DURATION_LITERAL, (line) => !/(transition|animation)/.test(line));
    expect(offenders).toEqual([]);
  });
});
