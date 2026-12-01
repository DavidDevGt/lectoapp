import { ComprehensionLevel } from '../../types/api';

interface LevelIconProps {
  level: ComprehensionLevel;
  size?: number;
}

/**
 * Icono de nivel de comprensión: una forma distinta por nivel (píldora, nota con
 * pliegue, burbuja), para que la distinción nunca dependa solo del color (WCAG 1.4.1).
 * Es decorativo: la etiqueta de texto que lo acompaña ya nombra el nivel.
 * Mismas formas que `mobile/src/components/icons/LevelIcon.tsx`.
 */
export function LevelIcon({ level, size = 16 }: LevelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {level === 'LITERAL' && (
        <>
          <rect x={2} y={7.5} width={24} height={13} rx={6.5} />
          <path d="M7 12.5H21" />
          <path d="M7 17Q11 15.4 15 17T21 16.6" />
        </>
      )}
      {level === 'INFERENTIAL' && (
        <>
          <path d="M4 5H20L24 9V23H4Z" />
          <path d="M20 5V9H24" />
          <path d="M8 15H19 M15.5 11.6L19.4 15L15.5 18.4" />
        </>
      )}
      {level === 'CRITICAL' && (
        <>
          <circle cx={14} cy={13} r={10} />
          <path d="M10 21L8 25L13 22.4" />
          <path d="M11.4 10.6Q11.4 8 14 8Q16.8 8 16.4 10.8Q16.1 12.4 14.2 13.4V14.8" />
          <circle cx={14.2} cy={17.6} r={1.2} />
        </>
      )}
    </svg>
  );
}
