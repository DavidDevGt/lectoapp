/**
 * GENERADO por admin/scripts/build-tokens.mjs desde contracts/design-tokens.json. No editar a mano: cambia la fuente y corre `pnpm tokens:build` en admin/.
 *
 * Lo reexporta `colors.ts`; las pantallas importan siempre desde ahí.
 */

export const colors = {
  // Marca principal (azul Guatemala e índigo gamificado)
  brandPrimary: '#2563EB',
  brandHover: '#1D4ED8',
  brandBg: '#EFF6FF',
  brandFg: '#1E40AF',
  /** Solo para bordes y divisores sobre fondos de marca claros: contraste insuficiente para texto. */
  brandLightText: '#DBEAFE',
  /** Texto secundario legible sobre brandPrimary (4.75:1). */
  textOnBrandMuted: '#EFF6FF',
  brandGradientStart: '#3B82F6',
  brandGradientEnd: '#1D4ED8',
  /** Brand al 10 % de opacidad (sufijo hex 1A), para el chip de grado activo. */
  brandTint: '#2563EB1A',
  /** Fondo del ícono adaptativo de Android (app.json); un test verifica que coincida. */
  iconBackground: '#E6F4FE',

  // Fondos y superficies
  bgApp: '#F8FAFC',
  bgSurface: '#FFFFFF',
  bgSunken: '#F1F5F9',
  bgElevated: '#FFFFFF',
  bgDark: '#0F172A',
  overlayBg: 'rgba(15, 23, 42, 0.75)',

  // Bordes y divisores
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  borderFocus: '#3B82F6',

  // Texto. Todos los tonos cumplen >= 4.5:1 sobre bgSurface, bgApp y bgSunken.
  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#556377',
  /** Placeholders de formulario: 4.97:1 sobre bgSunken. */
  textSubtle: '#5B6B80',
  textOnBrand: '#FFFFFF',

  // Niveles de comprensión lectora
  literalBg: '#E0F2FE',
  literalFg: '#0369A1',
  literalSolid: '#0284C7',
  inferentialBg: '#EEF2FF',
  inferentialFg: '#3730A3',
  inferentialSolid: '#4F46E5',
  criticalBg: '#FDF4FF',
  criticalFg: '#86198F',
  criticalSolid: '#C026D3',

  // Niveles de progresión del estudiante, verificados contra el fondo de su badge
  beginner: '#556377',
  intermediate: '#0F766E',
  advanced: '#2563EB',
  expert: '#9333EA',
  supreme: '#92400E',

  // Estado
  successBg: '#DCFCE7',
  successFg: '#15803D',
  successSolid: '#16A34A',
  pendingBg: '#FEF3C7',
  pendingFg: '#92400E',
  pendingSolid: '#D97706',
  dangerBg: '#FEE2E2',
  dangerFg: '#991B1B',
  dangerSolid: '#DC2626',
  /** Fondo del aviso de sincronización pendiente. */
  syncBannerBg: '#475569',

  // Recompensas y rachas gamificadas
  goldBg: '#FEF3C7',
  goldFg: '#B45309',
  goldSolid: '#F59E0B',
  streakBg: '#FFE4E6',
  streakFg: '#BE123C',
  streakSolid: '#F43F5E',
};

/** Sombras de React Native: propiedades de estilo literales (shadowColor/Offset/Opacity/Radius y elevation de Android). */
export const shadows = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
};

/** Espaciado en puntos. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

/** Radios en puntos. */
export const borderRadius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  full: 9999,
};

/** Tamaño mínimo de un objetivo táctil: WCAG 2.2 AA §2.5.8 pide 24pt; Apple y Material piden 44/48. Se usa 48 en los controles importantes. */
export const touchTarget = {
  min: 44,
  comfortable: 48,
};

/** Duraciones de animación en milisegundos. */
export const duration = {
  fast: 120,
  base: 220,
  slow: 320,
};

/** Ancho máximo de una columna de texto: más de ~680pt vuelve la lectura incómoda en tablet. */
export const layout = {
  maxReadingWidth: 680,
  maxContentWidth: 560,
};
