/**
 * GENERADO por admin/scripts/build-tokens.mjs desde contracts/design-tokens.json. No editar a mano: cambia la fuente y corre `pnpm tokens:build` en admin/.
 *
 * Lo reexporta `tokens.ts`, que además define `token()` y `chartColors`.
 */

export const tokens = {
  // ── Neutros (papel a grafito) ──
  '--color-neutral-50': '#FAF6EC',
  '--color-neutral-100': '#EFE8D6',
  '--color-neutral-200': '#E2DAC4',
  '--color-neutral-300': '#C9BFA6',
  '--color-neutral-400': '#8A826D',
  '--color-neutral-500': '#5A5F66',
  '--color-neutral-600': '#454A52',
  '--color-neutral-700': '#33373D',
  '--color-neutral-800': '#22252B',
  '--color-neutral-900': '#181A1E',

  // ── Superficies ──
  '--color-bg-app': '#FAF6EC',
  '--color-bg-surface': '#FFFDF7',
  '--color-bg-sunken': '#EFE8D6',
  '--color-bg-overlay': 'rgba(34, 37, 43, 0.45)',
  '--color-border': '#E2DAC4',
  '--color-border-strong': '#8A826D',

  // ── Texto ──
  '--color-text-primary': '#22252B',
  '--color-text-secondary': '#454A52',
  '--color-text-muted': '#5A5F66',
  '--color-text-on-brand': '#FFFDF7',
  '--color-text-on-dark': '#FAF6EC',

  // ── Marca: tinta azul ──
  '--color-brand-bg': '#DCE7F7',
  '--color-brand-fg': '#17407A',
  '--color-brand-solid': '#17407A',
  '--color-brand-solid-hover': '#102E5A',
  '--color-sidebar-bg': '#22252B',
  '--color-sidebar-active': '#33373D',
  '--color-focus-ring': '#17407A',

  // ── Nivel de comprensión: resaltadores. Nunca se distingue solo por color: lleva forma y etiqueta (WCAG 1.4.1) ──
  '--color-literal-bg': '#FFE680',
  '--color-literal-fg': '#4A3600',
  '--color-literal-solid': '#8A6400',
  '--color-inferential-bg': '#CFEFF2',
  '--color-inferential-fg': '#0A4F5C',
  '--color-inferential-solid': '#0B7285',
  '--color-critical-bg': '#FBD5E6',
  '--color-critical-fg': '#7D1148',
  '--color-critical-solid': '#B3216B',

  // ── Estado de flujo editorial. «Pendiente/revisar» es naranja quemado; el rojo solo existe para acciones destructivas ──
  '--color-success-bg': '#D8EFD3',
  '--color-success-fg': '#1F4D26',
  '--color-success-solid': '#2E6B34',
  '--color-pending-bg': '#FFE3BF',
  '--color-pending-bg-hover': '#FFD79E',
  '--color-pending-fg': '#6B3300',
  '--color-pending-solid': '#9A4D00',
  '--color-danger-bg': '#FADAD6',
  '--color-danger-fg': '#8A1C14',
  '--color-danger-solid': '#B3261E',
  '--color-danger-solid-hover': '#8A1C14',

  // ── Estado de lectura ──
  '--color-status-draft-bg': '#EFE8D6',
  '--color-status-draft-fg': '#454A52',
  '--color-status-archived-bg': '#E2DAC4',
  '--color-status-archived-fg': '#454A52',

  // ── Nivel de progresión (solo gráficas): cinco pasos de grafito. Sin color propio: se leen por etiqueta y por patrón de relleno ──
  '--color-level-beginner': '#8A826D',
  '--color-level-intermediate': '#5A5F66',
  '--color-level-advanced': '#454A52',
  '--color-level-expert': '#33373D',
  '--color-level-supreme': '#22252B',

  // ── Radios ──
  '--radius-sm': '4px',
  '--radius-md': '6px',
  '--radius-lg': '8px',
  '--radius-xl': '12px',

  // ── Sombras (grafito, discretas) ──
  '--shadow-sm': '0 1px 2px rgba(34, 37, 43, 0.08)',
  '--shadow-md': '0 4px 12px rgba(34, 37, 43, 0.1)',
  '--shadow-lg': '0 12px 32px rgba(34, 37, 43, 0.18)',

  // ── Espaciado ──
  '--space-1': '4px',
  '--space-2': '8px',
  '--space-3': '12px',
  '--space-4': '16px',
  '--space-5': '24px',
  '--space-6': '32px',

  // ── Tipografía. Atkinson para todo el texto; Patrick Hand solo en títulos de página y estados vacíos, nunca en lectura, preguntas ni etiquetas de nivel. Atkinson estática solo tiene 400 y 700 ──
  '--font-text': '\'Atkinson Hyperlegible\', \'Segoe UI\', system-ui, sans-serif',
  '--font-display': '\'Patrick Hand\', \'Segoe Print\', \'Bradley Hand\', cursive',
  '--weight-regular': '400',
  '--weight-bold': '700',
  '--text-xs': '0.75rem',
  '--text-sm': '0.8125rem',
  '--text-md': '0.875rem',
  '--text-base': '1rem',
  '--text-lg': '1.125rem',
  '--text-xl': '1.25rem',
  '--text-2xl': '1.5rem',
  '--text-3xl': '1.75rem',
  '--leading-tight': '1.3',
  '--leading-normal': '1.5',
  '--leading-relaxed': '1.6',

  // ── Movimiento: breve y omitible (respeta «reducir movimiento»). Nada premia velocidad ──
  '--duration-fast': '120ms',
  '--duration-base': '220ms',
  '--duration-slow': '320ms',
  '--ease-standard': 'cubic-bezier(0.4, 0, 0.2, 1)',
  '--ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
} as const;
