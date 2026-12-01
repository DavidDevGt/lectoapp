// ESLint por paquete, solo sobre los archivos en staging. mobile/ no tiene ESLint (su gate es typecheck + test en CI/local).
const lintPackage = (pkg) => (files) =>
  `pnpm --dir ${pkg} exec eslint --max-warnings 0 --no-warn-ignored ${files.map((f) => `"${f}"`).join(' ')}`;

export default {
  'backend/**/*.{ts,tsx}': lintPackage('backend'),
  'admin/**/*.{ts,tsx}': lintPackage('admin'),
};
