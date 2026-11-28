import { useHealthStatusQuery } from '../api/healthQueries'
import styles from './HealthPage.module.css'

export function HealthPage() {
  const {
    data,
    error,
    isPending,
    isError,
    isFetching,
    dataUpdatedAt,
    refetch,
  } = useHealthStatusQuery()

  const badgeClass = isPending
    ? styles.badgePending
    : isError
      ? styles.badgeError
      : styles.badgeHealthy

  const badgeLabel = isPending
    ? 'Checking...'
    : isError
      ? 'Unavailable'
      : data.status

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="health-heading">
        <div className={styles.header}>
          <h1 id="health-heading" className={styles.title}>
            Herald API Health
          </h1>
          <span className={`${styles.badge} ${badgeClass}`}>{badgeLabel}</span>
        </div>

        <p className={styles.subtitle}>
          Verifies connectivity between the React frontend and Django backend.
        </p>

        <div className={styles.panel} role="status" aria-live="polite">
          {isPending && <p>Contacting the backend health endpoint...</p>}

          {isError && (
            <>
              <p>{error.message}</p>
              {error.status !== null && (
                <p className={styles.meta}>HTTP status: {error.status}</p>
              )}
            </>
          )}

          {data && !isError && (
            <>
              <p>{data.message}</p>
              <p className={styles.meta}>
                Last checked:{' '}
                {new Date(dataUpdatedAt).toLocaleTimeString()}
              </p>
            </>
          )}
        </div>

        <div className={styles.actions}>
          <code>GET /api/health/</code>
          <button
            type="button"
            className={styles.button}
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? 'Checking...' : 'Check again'}
          </button>
        </div>
      </section>
    </main>
  )
}
