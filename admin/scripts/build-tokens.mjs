#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Genera los tokens de cada superficie desde la fuente única `contracts/design-tokens.json`.
 *
 * Salidas (todas versionadas, todas con encabezado "GENERADO"):
 *   admin/src/styles/tokens.generated.ts   objeto `tokens` (lo lee Recharts y tokens.ts)
 *   admin/src/styles/tokens.css            custom properties del panel
 *   mobile/src/theme/tokens.generated.ts   colors, shadows, spacing, … de la app
 *   portfolio/styles/tokens.css            custom properties del sitio estático
 *
 * Uso (desde admin/):
 *   pnpm tokens:build            escribe los archivos
 *   node scripts/build-tokens.mjs --check   falla si lo versionado difiere de lo generado
 *
 * Sin dependencias: el repo no tiene workspace raíz y esto se ejecuta con el Node del proyecto.
 */

export const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SOURCE = 'contracts/design-tokens.json';
const HEADER = `GENERADO por admin/scripts/build-tokens.mjs desde ${SOURCE}. No editar a mano: cambia la fuente y corre \`pnpm tokens:build\` en admin/.`;

/** @typedef {{ path: string[], value: unknown, type?: string, description?: string, alpha?: number }} Token */

/**
 * Aplana el documento DTCG en tokens y registra la descripción de cada grupo.
 * @param {Record<string, any>} node
 * @returns {{ tokens: Token[], groups: Map<string, string> }}
 */
function flatten(node) {
  /** @type {Token[]} */
  const tokens = [];
  const groups = new Map();
  const walk = (current, path) => {
    for (const [key, child] of Object.entries(current)) {
      if (key.startsWith('$') || typeof child !== 'object' || child === null) continue;
      const childPath = [...path, key];
      if ('$value' in child) {
        tokens.push({
          path: childPath,
          value: child.$value,
          type: child.$type,
          description: child.$description,
          alpha: child.$extensions?.lectoapp?.alpha,
        });
      } else {
        if (child.$description) groups.set(childPath.join('.'), child.$description);
        walk(child, childPath);
      }
    }
  };
  walk(node, []);
  return { tokens, groups };
}

/** @param {string} hex */
function hexToRgb(hex) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Solo se puede aplicar opacidad a colores #RRGGBB; recibido "${hex}"`);
  const n = parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Crea el resolvedor de referencias `{a.b.c}` (también interpoladas dentro de un texto).
 * @param {Token[]} tokens
 */
function createResolver(tokens) {
  const byPath = new Map(tokens.map((t) => [t.path.join('.'), t]));
  const cache = new Map();
  const resolveToken = (token, trail = []) => {
    const id = token.path.join('.');
    if (cache.has(id)) return cache.get(id);
    if (trail.includes(id)) throw new Error(`Referencia circular: ${[...trail, id].join(' → ')}`);
    let value = token.value;
    if (typeof value === 'string') {
      value = value.replace(/\{([^}]+)\}/g, (_, ref) => {
        const target = byPath.get(ref);
        if (!target) throw new Error(`El token ${id} referencia {${ref}}, que no existe`);
        return String(resolveToken(target, [...trail, id]));
      });
      if (token.alpha !== undefined) {
        const [r, g, b] = hexToRgb(value);
        value = `rgba(${r}, ${g}, ${b}, ${token.alpha})`;
      }
    }
    cache.set(id, value);
    return value;
  };
  return resolveToken;
}

/** Quita los grupos "_sección": son solo agrupación visual y no forman parte del nombre. */
const nameSegments = (path) => path.filter((segment) => !segment.startsWith('_'));
const groupId = (path, upTo) => path.slice(0, upTo).join('.');

const quote = (text) => `'${String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/** Serializa un valor como literal de TypeScript. */
function toTs(value, indent) {
  if (typeof value === 'string') return quote(value);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  const pad = ' '.repeat(indent + 2);
  const entries = Object.entries(value).map(([k, v]) => `${pad}${/^[a-z_$][\w$]*$/i.test(k) ? k : quote(k)}: ${toTs(v, indent + 2)},`);
  return `{\n${entries.join('\n')}\n${' '.repeat(indent)}}`;
}

/**
 * Emite una lista de tokens agrupada por sección, llamando a `line` por token.
 * @param {Token[]} list
 * @param {Map<string, string>} groups
 * @param {(token: Token, section: string | undefined) => string[]} render
 * @param {(text: string) => string} sectionComment
 */
function bySection(list, groups, render, sectionComment) {
  const out = [];
  let current;
  for (const token of list) {
    const sectionIndex = token.path.findIndex((segment, i) => i > 0 && segment.startsWith('_'));
    const section = sectionIndex === -1 ? undefined : groups.get(groupId(token.path, sectionIndex + 1));
    if (section !== current) {
      if (out.length > 0) out.push('');
      if (section) out.push(sectionComment(section));
      current = section;
    }
    out.push(...render(token, section));
  }
  return out;
}

/** @param {Record<string, any>} doc */
export function buildOutputs(doc) {
  const { tokens, groups } = flatten(doc);
  const resolve_ = createResolver(tokens);
  const of = (root) => tokens.filter((t) => t.path[0] === root);

  const cssName = (t) => `--${nameSegments(t.path.slice(1)).join('-')}`;
  const cssLines = (root) =>
    bySection(of(root), groups, (t) => [`  ${cssName(t)}: ${resolve_(t)};`], (text) => `  /* ${text} */`);

  const cssFile = (title, root) =>
    `/**\n * ${title}\n * ${HEADER}\n */\n\n:root {\n${cssLines(root).join('\n')}\n}\n`;

  const adminTs = (() => {
    const lines = bySection(
      of('admin'),
      groups,
      (t) => [`  ${quote(cssName(t))}: ${quote(resolve_(t))},`],
      (text) => `  // ── ${text} ──`,
    );
    return `/**\n * ${HEADER}\n *\n * Lo reexporta \`tokens.ts\`, que además define \`token()\` y \`chartColors\`.\n */\n\nexport const tokens = {\n${lines.join('\n')}\n} as const;\n`;
  })();

  const mobileTs = (() => {
    const exportsByName = new Map();
    for (const t of of('mobile')) {
      const name = t.path[1];
      if (!exportsByName.has(name)) exportsByName.set(name, []);
      exportsByName.get(name).push(t);
    }
    const blocks = [...exportsByName].map(([name, list]) => {
      const description = groups.get(`mobile.${name}`);
      const body = bySection(
        list,
        groups,
        (t) => {
          const key = nameSegments(t.path.slice(2)).join('-');
          const prefix = t.description ? [`  /** ${t.description} */`] : [];
          return [...prefix, `  ${/^[a-z_$][\w$]*$/i.test(key) ? key : quote(key)}: ${toTs(resolve_(t), 2)},`];
        },
        (text) => `  // ${text}`,
      );
      return `${description ? `/** ${description} */\n` : ''}export const ${name} = {\n${body.join('\n')}\n};\n`;
    });
    return `/**\n * ${HEADER}\n *\n * Lo reexporta \`colors.ts\`; las pantallas importan siempre desde ahí.\n */\n\n${blocks.join('\n')}`;
  })();

  return [
    { path: 'admin/src/styles/tokens.generated.ts', content: adminTs },
    { path: 'admin/src/styles/tokens.css', content: cssFile('Tokens de diseño del panel de administración.', 'admin') },
    { path: 'mobile/src/theme/tokens.generated.ts', content: mobileTs },
    { path: 'portfolio/styles/tokens.css', content: cssFile('Tokens de diseño del portfolio.', 'portfolio') },
  ];
}

/** Lee la fuente única del repo. */
export function readSource() {
  return JSON.parse(readFileSync(resolve(REPO_ROOT, SOURCE), 'utf-8'));
}

function main() {
  const outputs = buildOutputs(readSource());
  if (process.argv.includes('--check')) {
    const stale = outputs.filter((o) => {
      try {
        return readFileSync(resolve(REPO_ROOT, o.path), 'utf-8') !== o.content;
      } catch {
        return true;
      }
    });
    if (stale.length > 0) {
      console.error(`Desactualizados (corre \`pnpm tokens:build\`):\n${stale.map((o) => `  ${o.path}`).join('\n')}`);
      process.exit(1);
    }
    console.log(`Tokens al día (${outputs.length} archivos).`);
    return;
  }
  for (const o of outputs) writeFileSync(resolve(REPO_ROOT, o.path), o.content);
  console.log(`Tokens generados:\n${outputs.map((o) => `  ${o.path}`).join('\n')}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
