import { useCallback, useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';
import {
  createPayment,
  deletePayment,
  getMyPayments,
  updatePayment,
} from '../services/paymentService';
import { AppHeader } from '../components/AppHeader';
import { PaymentTypeIcon } from '../components/PaymentTypeIcon';
import { BottomNavIcon } from '../components/BottomNavIcon';
import { PaymentCard } from '../components/PaymentCard';
import { PaymentFormModal } from '../components/PaymentFormModal';
import { ConfirmModal } from '../components/ConfirmModal';
import { ErrorState, LoadingCards } from '../components/StateFeedback';
import styles from './ManagePaymentsPage.module.css';

const PAYMENT_OPTION_PILLS = ['Bank', 'USDT', 'UPI', 'Paytm', 'PayPal'];

const DISCLAIMER_ITEMS = [
  '1. Use only a bank account that matches your profile name.',
  '2. Do not link the same bank account to multiple Task Planet accounts.',
  '3. Fraudulent activity may result in account blocking.',
];

const BOTTOM_TABS = [
  { key: 'Home', label: 'Home' },
  { key: 'Tasks', label: 'Tasks' },
  { key: 'Social', label: 'Social' },
  { key: 'LeaderBoard', label: 'Leader Board' },
  { key: 'Chat', label: 'Chat' },
];

export function ManagePaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('Bank');
  const [editingPayment, setEditingPayment] = useState(null);

  const [deletingPayment, setDeletingPayment] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadPayments = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getMyPayments();
      setPayments(data.payments || []);
    } catch (err) {
      setError(err.message || 'Unable to load payment methods.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPayments();
  }, [loadPayments]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((current) => (current === message ? '' : current));
    }, 3500);
  };

  const handleOpenAdd = (type) => {
    setEditingPayment(null);
    setSelectedType(type);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (payment) => {
    setEditingPayment(payment);
    setSelectedType(payment.paymentType);
    setIsFormOpen(true);
  };

  const handleSavePayment = async (payload) => {
    if (editingPayment) {
      const data = await updatePayment(editingPayment._id, payload);
      setPayments((prev) =>
        prev.map((item) => (item._id === editingPayment._id ? data.payment : item))
      );
      showToast('Payment method updated');
    } else {
      const data = await createPayment(payload);
      setPayments((prev) => [data.payment, ...prev]);
      showToast('Payment method added');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPayment) return;
    setIsDeleting(true);
    try {
      await deletePayment(deletingPayment._id);
      setPayments((prev) =>
        prev.filter((item) => item._id !== deletingPayment._id)
      );
      setDeletingPayment(null);
      showToast('Payment method removed');
    } catch (err) {
      setError(err.message || 'Failed to delete payment method.');
      setDeletingPayment(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={styles.pageShell}>
      <AppHeader title="My Payment ..." />

      <main className={styles.container}>
        <h2 className={styles.sectionHeading}>Add Payment Options</h2>

        <section className={styles.optionsGrid} aria-label="Add payment options">
          {PAYMENT_OPTION_PILLS.map((type) => (
            <button
              key={type}
              type="button"
              className={styles.optionPill}
              onClick={() => handleOpenAdd(type)}
            >
              <PaymentTypeIcon type={type} size={20} />
              <span>{type}</span>
            </button>
          ))}
        </section>

        {toast && (
          <div className={styles.toastSuccess} role="status">
            <span>{toast}</span>
            <button
              type="button"
              className={styles.toastClose}
              onClick={() => setToast('')}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        {isLoading ? (
          <LoadingCards count={3} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadPayments} />
        ) : payments.length === 0 ? (
          <div className={styles.emptyNotice}>
            <h3 className={styles.emptyTitle}>No payment options added yet</h3>
            <p className={styles.emptySub}>
              Tap any option above (Bank, USDT, UPI, Paytm, or PayPal) to add
              your payout account.
            </p>
          </div>
        ) : (
          <section className={styles.cardList} aria-label="Saved payment methods">
            {payments.map((payment) => (
              <PaymentCard
                key={payment._id}
                payment={payment}
                onEdit={handleOpenEdit}
                onDelete={setDeletingPayment}
              />
            ))}
          </section>
        )}

        <section className={styles.disclaimerSection} aria-label="Disclaimer">
          <div className={styles.disclaimerHeader}>
            <Lightbulb size={17} className={styles.bulbIcon} />
            <h3 className={styles.disclaimerTitle}>Disclaimer</h3>
          </div>
          <div className={styles.disclaimerCard}>
            {DISCLAIMER_ITEMS.map((line, index) => (
              <div
                key={line}
                className={`${styles.disclaimerRow} ${
                  index < DISCLAIMER_ITEMS.length - 1
                    ? styles.disclaimerRowBorder
                    : ''
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className={styles.bottomNavWrap} aria-label="Bottom Navigation">
        <div className={styles.bottomNav}>
          {BOTTOM_TABS.map(({ key, label }) => {
            const isActive = key === 'Home';
            return (
              <button
                key={key}
                type="button"
                disabled={!isActive}
                className={`${styles.navItem} ${
                  isActive ? styles.navItemActive : ''
                }`}
              >
                <BottomNavIcon tab={key} size={19} />
                <span className={styles.navLabel}>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <PaymentFormModal
        isOpen={isFormOpen}
        selectedType={selectedType}
        initialPayment={editingPayment}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSavePayment}
      />

      <ConfirmModal
        isOpen={Boolean(deletingPayment)}
        payment={deletingPayment}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onCancel={() => setDeletingPayment(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
