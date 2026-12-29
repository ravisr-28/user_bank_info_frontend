import { AlertCircle, Plus, RefreshCw, Wallet } from 'lucide-react';
import styles from './StateFeedback.module.css';

export function LoadingCards({ count = 3 }) {
  return (
    <div className={styles.skeletonList} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className={styles.skeletonCard} />
      ))}
    </div>
  );
}

export function EmptyState({
  title = 'No payment methods yet',
  message = 'Add your Bank, Paytm, UPI, PayPal, or USDT details to receive payouts.',
  actionLabel,
  onAction,
}) {
  return (
    <div className={styles.card}>
      <div className={styles.iconBox}>
        <Wallet size={24} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message}</p>
      {actionLabel && onAction && (
        <button type="button" className={styles.actionBtn} onClick={onAction}>
          <Plus size={16} />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
}) {
  return (
    <div className={styles.card} role="alert">
      <div className={`${styles.iconBox} ${styles.errorIconBox}`}>
        <AlertCircle size={24} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message || 'Failed to load data.'}</p>
      {onRetry && (
        <button type="button" className={styles.actionBtn} onClick={onRetry}>
          <RefreshCw size={15} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
