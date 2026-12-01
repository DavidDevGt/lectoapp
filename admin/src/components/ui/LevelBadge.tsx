import { ComprehensionLevel } from '../../types/api';
import { COMPREHENSION_LEVEL_LABEL } from '../../utils/labels';
import { LevelIcon } from './LevelIcon';
import styles from './LevelBadge.module.css';

interface LevelBadgeProps {
  level: ComprehensionLevel;
}

/** Nivel de comprensión: icono con forma propia + etiqueta + color de resaltador. */
export function LevelBadge({ level }: LevelBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[level]}`} data-level={level}>
      <LevelIcon level={level} />
      {COMPREHENSION_LEVEL_LABEL[level]}
    </span>
  );
}
