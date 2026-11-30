#!/usr/bin/env node
// Hook PreToolUse (Edit|Write): bloquea la edición de migraciones de Prisma ya versionadas.
//
// Una migración commiteada pudo haberse aplicado en otra base de datos. Si se edita, su checksum
// deja de coincidir y `prisma migrate deploy` falla en producción. Las migraciones recién generadas
// (todavía sin versionar en git) sí se pueden ajustar antes de commitearlas.
import { execFileSync } from 'node:child_process';
import { relative, resolve } from 'node:path';

const MIGRATIONS_DIR = 'backend/prisma/migrations/';

let input = '';
for await (const chunk of process.stdin) input += chunk;

const filePath = JSON.parse(input || '{}').tool_input?.file_path;
if (!filePath) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const relPath = relative(projectDir, resolve(projectDir, filePath)).replaceAll('\\', '/');
if (!relPath.startsWith(MIGRATIONS_DIR)) process.exit(0);

let tracked = true;
try {
  execFileSync('git', ['ls-files', '--error-unmatch', relPath], { cwd: projectDir, stdio: 'ignore' });
} catch {
  tracked = false;
}

if (tracked) {
  process.stderr.write(
    `Bloqueado: ${relPath} es una migración ya versionada y es inmutable. ` +
      'Modifica backend/prisma/schema.prisma y crea una migración nueva con ' +
      '`pnpm exec prisma migrate dev --name <descripcion>`.\n',
  );
  process.exit(2);
}
