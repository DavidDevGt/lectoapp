/**
 * GENERADO por admin/scripts/build-tokens.mjs desde contracts/design-tokens.json. No editar a mano: cambia la fuente y corre `pnpm tokens:build` en admin/.
 *
 * Lo reexporta `colors.ts`; las pantallas importan siempre desde ahí.
 */

export const colors = {
  // Marca: tinta azul de bolígrafo
  brandPrimary: '#17407A',
  brandHover: '#102E5A',
  /** Fondo suave de marca (chips activos) */
  brandBg: '#DCE7F7',
  brandFg: '#17407A',
  /** Solo para bordes y divisores sobre fondos de marca claros: contraste insuficiente para texto. */
  brandLightText: '#B7CCEB',
  /** Texto secundario legible sobre brandPrimary. */
  textOnBrandMuted: '#DCE7F7',
  /** Marca al 10 % de opacidad (sufijo hex 1A), para el chip de grado activo. */
  brandTint: '#17407A1A',
  /** Fondo del ícono adaptativo de Android (app.json); un test verifica que coincida. */
  iconBackground: '#FAF6EC',

  // Fondos y superficies
  /** Papel */
  bgApp: '#FAF6EC',
  /** La hoja */
  bgSurface: '#FFFDF7',
  /** Cartulina */
  bgSunken: '#EFE8D6',
  overlayBg: 'rgba(34, 37, 43, 0.75)',

  // Bordes. «border» es decorativo; «borderStrong» identifica controles y cumple 3:1
  border: '#E2DAC4',
  borderStrong: '#8A826D',

  // Texto. Todos los tonos cumplen >= 4.5:1 sobre bgSurface, bgApp y bgSunken.
  textPrimary: '#22252B',
  textSecondary: '#454A52',
  textMuted: '#5A5F66',
  /** Placeholders de formulario: 5,27:1 sobre bgSunken. */
  textSubtle: '#5A5F66',
  textOnBrand: '#FFFDF7',

  // Niveles de comprensión lectora: resaltadores. Nunca solo color: forma + etiqueta (WCAG 1.4.1)
  literalBg: '#FFE680',
  literalFg: '#4A3600',
  literalSolid: '#8A6400',
  inferentialBg: '#CFEFF2',
  inferentialFg: '#0A4F5C',
  inferentialSolid: '#0B7285',
  criticalBg: '#FBD5E6',
  criticalFg: '#7D1148',
  criticalSolid: '#B3216B',

  // Progresión: sin color propio, solo grafito. Los cinco nombres quedan como alias de un mismo tono hasta que Badge deje de usarlos
  beginner: '#454A52',
  intermediate: '#454A52',
  advanced: '#454A52',
  expert: '#454A52',
  supreme: '#454A52',
  /** Renglón recorrido (8,26:1 sobre papel). */
  progressFill: '#454A52',
  /** Contorno del renglón pendiente (3,54:1 sobre papel). */
  progressEmpty: '#8A826D',

  // Estado. «pending» es «revisar»: naranja quemado, nunca rojo en la pantalla del estudiante
  successBg: '#D8EFD3',
  successFg: '#1F4D26',
  successSolid: '#2E6B34',
  pendingBg: '#FFE3BF',
  pendingFg: '#6B3300',
  dangerBg: '#FADAD6',
  dangerFg: '#8A1C14',
  dangerSolid: '#B3261E',
  /** Fondo del aviso de sincronización pendiente. */
  syncBannerBg: '#454A52',

  // Puntos y racha: sin oro ni rosa de juego; mismo tono de marca. Se retiran cuando ProfileScreen deje de usarlos
  goldBg: '#DCE7F7',
  goldFg: '#17407A',
  goldSolid: '#17407A',
  streakBg: '#DCE7F7',
  streakFg: '#17407A',
  streakSolid: '#17407A',
};

/** Sombras de React Native: propiedades de estilo literales (shadowColor/Offset/Opacity/Radius y elevation de Android). */
export const shadows = {
  sm: {
    shadowColor: '#22252B',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#22252B',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#22252B',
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

/** Nombres de familia tal como se registran con expo-font (useFonts). Patrick Hand tiene un solo peso: no se le aplica fontWeight (Android simularía negrita). */
export const fonts = {
  text: 'AtkinsonHyperlegible-Regular',
  textBold: 'AtkinsonHyperlegible-Bold',
  display: 'PatrickHand-Regular',
};

/** Escala tipográfica (sp). Tamaños de lectura con respaldo débil (investigación 13.9): hipótesis a validar en dispositivo. */
export const typography = {
  body: {
    fontFamily: 'AtkinsonHyperlegible-Regular',
    fontSize: 18,
    lineHeight: 29,
  },
  question: {
    fontFamily: 'AtkinsonHyperlegible-Bold',
    fontSize: 18,
    lineHeight: 27,
  },
  option: {
    fontFamily: 'AtkinsonHyperlegible-Regular',
    fontSize: 17,
    lineHeight: 24,
  },
  feedback: {
    fontFamily: 'AtkinsonHyperlegible-Regular',
    fontSize: 16,
    lineHeight: 24,
  },
  small: {
    fontFamily: 'AtkinsonHyperlegible-Regular',
    fontSize: 14,
    lineHeight: 20,
  },
  levelLabel: {
    fontFamily: 'AtkinsonHyperlegible-Bold',
    fontSize: 13,
    lineHeight: 17,
  },
  screenTitle: {
    fontFamily: 'PatrickHand-Regular',
    fontSize: 28,
    lineHeight: 32,
  },
  sectionTitle: {
    fontFamily: 'PatrickHand-Regular',
    fontSize: 22,
    lineHeight: 28,
  },
  marginNote: {
    fontFamily: 'PatrickHand-Regular',
    fontSize: 20,
    lineHeight: 26,
  },
};
