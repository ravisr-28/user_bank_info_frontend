import { AlertTriangle, X } from 'lucide-react';
import { PaymentTypeIcon } from './PaymentTypeIcon';
import styles from './ConfirmModal.module.css';

function getSummaryValue(payment) {
  if (!payment) return '';
  switch (payment.paymentType) {
    case 'Bank':
      return `${payment.bankName} (${payment.accountNumber})`;
    case 'Paytm':
      return payment.paytmNumber;
    case 'UPI':
      return payment.upiId;
    case 'PayPal':
      return payment.paypalEmail;
    case 'USDT':
      return payment.usdtAddress;
    default:
      return '';
  }
}

export function ConfirmModal({
  isOpen,
  payment = null,
  confirmLabel = 'Delete',
  isLoading = false,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  const paymentType = payment?.paymentType || 'Account';
  const summaryValue = getSummaryValue(payment);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) onCancel();
      }}
    >
      <div className={styles.sheet}>
        <div className={styles.headerRow}>
          <h3 className={styles.title}>Delete Confirmation</h3>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onCancel}
            disabled={isLoading}
            aria-label="Close confirmation"
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.previewCard}>
          <div className={styles.previewTop}>
            <PaymentTypeIcon type={paymentType} size={22} />
            <span className={styles.previewType}>{paymentType}</span>
          </div>
          <div className={styles.previewValue}>
            {paymentType}: {summaryValue}
          </div>
        </div>

        <div className={styles.warningBox}>
          <AlertTriangle size={18} className={styles.warningIcon} />
          <p className={styles.warningText}>
            Are you sure you want to delete this {paymentType}? This action cannot
            be undone.
          </p>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.confirmBtn}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
