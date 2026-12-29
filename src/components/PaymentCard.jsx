import { useState } from 'react';
import { Check, Copy, Eye, EyeOff, Pencil } from 'lucide-react';
import { PaymentTypeIcon } from './PaymentTypeIcon';
import styles from './PaymentCard.module.css';

function maskMiddle(value, startVisible = 2, endVisible = 4) {
  if (!value) return '';
  if (value.length <= startVisible + endVisible) return value;
  const stars = '*'.repeat(Math.min(7, value.length - startVisible - endVisible));
  return `${value.slice(0, startVisible)}${stars}${value.slice(-endVisible)}`;
}

export function PaymentCard({ payment, onEdit, onDelete }) {
  const [revealAccount, setRevealAccount] = useState(false);
  const [copied, setCopied] = useState(false);

  const isBank = payment.paymentType === 'Bank';
  const cardTitle = isBank ? payment.bankName : payment.paymentType;
  const singleValue =
    payment.paytmNumber ||
    payment.upiId ||
    payment.paypalEmail ||
    payment.usdtAddress ||
    '';

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.identity}>
          <PaymentTypeIcon type={payment.paymentType} size={26} />
          <h3 className={styles.titleText}>{cardTitle}</h3>
        </div>

        <span className={styles.blueBadge}>{payment.paymentType}</span>
      </div>

      {isBank ? (
        <div className={styles.bankBody}>
          <div className={styles.bankRow}>
            <span className={styles.valueGroup}>
              <span className={styles.primaryValue}>
                A/C No.{' '}
                {revealAccount
                  ? payment.accountNumber
                  : maskMiddle(payment.accountNumber, 2, 4)}
              </span>
              <button
                type="button"
                className={styles.iconAction}
                onClick={() => setRevealAccount((prev) => !prev)}
                aria-label={
                  revealAccount ? 'Hide account number' : 'Show account number'
                }
              >
                {revealAccount ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </span>

            <span className={styles.primaryValue}>
              IFSC: {maskMiddle(payment.ifscCode, 2, 2)}
            </span>
          </div>

          <div className={styles.bankRow}>
            <span className={styles.primaryValue}>{payment.accountHolderName}</span>
            <span className={styles.branchText}>{payment.branchName}</span>
          </div>
        </div>
      ) : (
        <div className={styles.singleBody}>
          <span className={styles.primaryValue}>{singleValue}</span>
          <button
            type="button"
            className={styles.iconAction}
            onClick={() => handleCopy(singleValue)}
            aria-label={`Copy ${payment.paymentType} value`}
          >
            {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
          </button>
        </div>
      )}

      <div className={styles.divider} />

      <div className={styles.footerRow}>
        <button
          type="button"
          className={styles.editIconBtn}
          onClick={() => onEdit(payment)}
          aria-label={`Edit ${payment.paymentType}`}
          title="Edit"
        >
          <Pencil size={16} />
        </button>

        <button
          type="button"
          className={styles.removeBtn}
          onClick={() => onDelete(payment)}
        >
          <span className={styles.removeCircle} aria-hidden="true">
            ×
          </span>
          <span>Remove Account</span>
        </button>
      </div>
    </article>
  );
}
