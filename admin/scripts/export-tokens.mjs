#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

/**
 * Exporta la paleta a formato DTCG para herramientas de diseño (Figma, Tokens Studio).
 *
 * La fuente de verdad es tokens.css, que tokens.test.ts mantiene sincronizado con tokens.ts.
 * Copiar los colores a mano garantizaría que diverjan en la primera corrección, así que el
 * JSON se genera desde ahí.
 *
 * Genera:
 *   contracts/design-tokens.json  formato DTCG
 *
 * Uso: pnpm tokens:export
 */

const ROOT = resolve(process.cwd(), '..');
const CSS = resolve(process.cwd(), 'src/styles/tokens.css');
const JSON_OUT = resolve(ROOT, 'contracts/design-tokens.json');

const css = readFileSync(CSS, 'utf-8');
const tokens = {};
for (const match of css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
  tokens[match[1]] = match[2].trim();
}

const isColor = (name) => name.startsWith('--color-');

/* ── DTCG JSON ─────────────────────────────────────────────────────────────── */

const dtcg = { $description: 'Tokens de diseño de LectoApp. Generado por admin/scripts/export-tokens.mjs — no editar a mano.' };
for (const [name, value] of Object.entries(tokens)) {
  const [, group, ...rest] = name.split('-');
  const key = rest.join('-') || group;
  dtcg[group] ??= {};
  dtcg[group][key] = {
    $value: value,
    $type: isColor(name) ? 'color' : group === 'space' || group === 'radius' ? 'dimension' : 'shadow',
  };
}
mkdirSync(dirname(JSON_OUT), { recursive: true });
writeFileSync(JSON_OUT, `${JSON.stringify(dtcg, null, 2)}\n`);

console.log(`Tokens exportados:
  ${JSON_OUT}   (${Object.keys(tokens).length} tokens, formato DTCG)`);
