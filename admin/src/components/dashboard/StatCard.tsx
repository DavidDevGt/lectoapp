import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  to?: string;
  icon?: ReactNode;
  /** `hero`: indicador clave, valor grande. `compact`: dato de apoyo, una sola línea. */
  size?: 'hero' | 'compact';
  /** `attention`: algo espera una acción de la persona editora. */
  tone?: 'attention';
}

export function StatCard({ label, value, hint, to, icon, size, tone }: StatCardProps) {
  const className = [styles.card, size === 'hero' && styles.hero, size === 'compact' && styles.compact, tone === 'attention' && styles.attention]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={className} aria-label={label} data-tone={tone}>
      <div className={styles.header}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <p className={styles.label}>{label}</p>
      </div>

      <p className={styles.value}>{value}</p>

      {to ? (
        <Link to={to} className={styles.hintLink}>
          {hint ?? 'Ver más'}
        </Link>
      ) : (
        hint && <p className={styles.hint}>{hint}</p>
      )}
    </article>
  );
}
