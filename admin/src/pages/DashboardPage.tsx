import { CheckCircle2, ClipboardCheck, Trophy, Users } from 'lucide-react';
import styles from './DashboardPage.module.css';
import { useAuthStore } from '../stores/authStore';
import { useDashboardStats } from '../hooks/useDashboardStats';
import { StatCard } from '../components/dashboard/StatCard';
import { ReadingsByStatusChart } from '../components/dashboard/ReadingsByStatusChart';
import { StudentsByLevelChart } from '../components/dashboard/StudentsByLevelChart';
import { TopReadingsChart } from '../components/dashboard/TopReadingsChart';
import { Skeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: stats, isLoading, isError, refetch } = useDashboardStats();
  const hasPendingQuestions = (stats?.questions.byStatus.DRAFT ?? 0) > 0;

  return (
    <div>
      <h1 className={styles.greeting}>Hola, {user?.name}</h1>
      <p className={styles.subtitle}>
        Así van tu contenido y el avance de tus estudiantes.
      </p>

      {isLoading && (
        <div className={styles.skeletonContainer} data-testid="dashboard-skeleton">
          <div className={styles.skeletonGrid}>
            <Skeleton height={120} borderRadius="8px" />
            <Skeleton height={120} borderRadius="8px" />
            <Skeleton height={120} borderRadius="8px" />
            <Skeleton height={120} borderRadius="8px" />
          </div>
          <Skeleton height={260} borderRadius="8px" />
        </div>
      )}

      {isError && (
        <div className={styles.errorState}>
          <p>No se pudieron cargar las métricas</p>
          <div className={styles.retryButton}>
            <Button variant="secondary" size="md" onClick={() => refetch()}>
              Reintentar
            </Button>
          </div>
        </div>
      )}

      {!isLoading && !isError && stats && (
        <>
          <section aria-labelledby="dash-summary">
            <h2 id="dash-summary" className={styles.sectionTitle}>Resumen</h2>
            <div className={styles.heroGrid}>
              <StatCard
                size="hero"
                tone={hasPendingQuestions ? "attention" : undefined}
                label="Pendientes de revisión"
                value={stats.questions.byStatus.DRAFT ?? 0}
                icon={<ClipboardCheck size={18} aria-hidden="true" />}
                hint={hasPendingQuestions ? "Revisar preguntas pendientes" : "Todo al día"}
                to={hasPendingQuestions ? "/readings" : undefined}
              />
              <StatCard
                size="hero"
                label="Estudiantes"
                value={stats.students.total}
                icon={<Users size={18} aria-hidden="true" />}
              />
              <StatCard
                size="hero"
                label="Publicadas"
                value={stats.readings.byStatus.PUBLISHED ?? 0}
                icon={<CheckCircle2 size={18} aria-hidden="true" />}
              />
              <StatCard
                size="hero"
                label="Tasa de aprobación promedio"
                value={`${stats.quizAttempts.passRatePercentage}%`}
                icon={<Trophy size={18} aria-hidden="true" />}
              />
            </div>
          </section>

          <section aria-labelledby="dash-content">
            <h2 id="dash-content" className={styles.sectionTitle}>Contenido</h2>
            <div className={styles.compactGrid}>
              <StatCard size="compact" label="Lecturas totales" value={stats.readings.total} />
              <StatCard size="compact" label="Borradores" value={stats.readings.byStatus.DRAFT ?? 0} />
              <StatCard size="compact" label="Preguntas totales" value={stats.questions.total} />
              <StatCard size="compact" label="Intentos de quiz" value={stats.quizAttempts.total} />
            </div>
          </section>

          <section aria-labelledby="dash-performance">
            <h2 id="dash-performance" className={styles.sectionTitle}>Rendimiento</h2>
            <div className={styles.chartsGrid}>
              <div className={styles.chartWide}>
                <TopReadingsChart topReadings={stats.topReadings} />
              </div>
              <ReadingsByStatusChart byStatus={stats.readings.byStatus} />
              <div className={styles.chartFull}>
                <StudentsByLevelChart byProgressionLevel={stats.students.byProgressionLevel} />
              </div>
            </div>
          </section>
        </>
      )}

    </div>
  );
}
