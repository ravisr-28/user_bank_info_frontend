import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { getAdminPayments } from '../services/adminService';
import {
  FIELD_DEFINITIONS,
  PAYMENT_TYPES,
  PAYMENT_TYPE_FIELDS,
} from '../utils/validators';
import { AppHeader } from '../components/AppHeader';
import { PaymentTypeIcon } from '../components/PaymentTypeIcon';
import { EmptyState, ErrorState, LoadingCards } from '../components/StateFeedback';
import styles from './AdminDashboardPage.module.css';

const INITIAL_FILTERS = {
  search: '',
  username: '',
  paymentType: '',
  bankName: '',
  ifscCode: '',
  paytmNumber: '',
  upiId: '',
  paypalEmail: '',
  usdtAddress: '',
};

const FILTER_INPUTS = [
  { key: 'username', label: 'Username', placeholder: 'e.g. alice' },
  { key: 'bankName', label: 'Bank Name', placeholder: 'e.g. HDFC' },
  { key: 'ifscCode', label: 'IFSC Code', placeholder: 'e.g. SBIN000' },
  { key: 'paytmNumber', label: 'Paytm Number', placeholder: 'e.g. 98765' },
  { key: 'upiId', label: 'UPI ID', placeholder: 'e.g. @okaxis' },
  { key: 'paypalEmail', label: 'PayPal Email', placeholder: 'e.g. @paypal.com' },
  { key: 'usdtAddress', label: 'USDT Address', placeholder: 'e.g. TNPee / 0x...' },
];

const FILTER_LABELS = {
  search: 'Search',
  username: 'Username',
  paymentType: 'Type',
  bankName: 'Bank',
  ifscCode: 'IFSC',
  paytmNumber: 'Paytm',
  upiId: 'UPI',
  paypalEmail: 'PayPal',
  usdtAddress: 'USDT',
};

export function AdminDashboardPage() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [debouncedFilters, setDebouncedFilters] = useState(INITIAL_FILTERS);
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [payments, setPayments] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [copiedId, setCopiedId] = useState('');
  const [inspectedPayment, setInspectedPayment] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const loadAdminPayments = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getAdminPayments({
        ...debouncedFilters,
        page,
        limit,
      });
      setPayments(data.payments || []);
      setPagination(
        data.pagination || {
          total: 0,
          page: 1,
          limit,
          totalPages: 0,
          hasNextPage: false,
          hasPrevPage: false,
        }
      );
    } catch (err) {
      setError(err.message || 'Failed to load user payment records.');
    } finally {
      setIsLoading(false);
    }
  }, [debouncedFilters, page, limit]);

  useEffect(() => {
    loadAdminPayments();
  }, [loadAdminPayments]);

  const activeFilters = useMemo(
    () =>
      Object.entries(filters).filter(([, value]) => String(value).trim() !== ''),
    [filters]
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setDebouncedFilters(INITIAL_FILTERS);
    setPage(1);
  };

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      setTimeout(() => setCopiedId(''), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  const renderDetails = (payment) => {
    const fields = PAYMENT_TYPE_FIELDS[payment.paymentType] || [];
    return (
      <div className={styles.detailPairs}>
        {fields.map((fieldKey) => {
          const val = payment[fieldKey] || '';
          const copyKey = `${payment._id}-${fieldKey}`;
          return (
            <div className={styles.detailItem} key={fieldKey}>
              <span className={styles.detailKey}>
                {FIELD_DEFINITIONS[fieldKey]?.label}:
              </span>
              <span className={styles.detailValue}>{val}</span>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={() => handleCopy(copyKey, val)}
                aria-label={`Copy ${FIELD_DEFINITIONS[fieldKey]?.label}`}
              >
                {copiedId === copyKey ? (
                  <Check size={13} color="#16a34a" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={styles.pageShell}>
      <AppHeader
        title="Admin Panel"
        subtitle="All Users Payment Information"
        wide
      />

      <main className={styles.container}>
        <section className={styles.topBarCard}>
          <div>
            <h2 className={styles.statsTitle}>All Users&apos; Payment Directory</h2>
            <p className={styles.statsSub}>
              Search and filter users across Bank, Paytm, UPI, PayPal, and USDT
            </p>
          </div>

          <div className={styles.statsActions}>
            <span className={styles.countChip}>
              {pagination.total} {pagination.total === 1 ? 'Record' : 'Records'}
            </span>
            <button
              type="button"
              className={styles.iconRefreshBtn}
              onClick={loadAdminPayments}
              disabled={isLoading}
            >
              <RefreshCw size={13} />
              <span>Refresh</span>
            </button>
          </div>
        </section>

        <section className={styles.filterCard} aria-label="Search and Filters">
          <div className={styles.searchBarRow}>
            <div className={styles.searchInputWrap}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search username, email, bank, IFSC, Paytm, UPI, PayPal, or USDT..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>

            <button
              type="button"
              className={`${styles.filterToggleBtn} ${
                showAdvanced ? styles.filterToggleBtnActive : ''
              }`}
              onClick={() => setShowAdvanced((prev) => !prev)}
            >
              <SlidersHorizontal size={14} />
              <span>Filters</span>
            </button>

            {activeFilters.length > 0 && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={handleResetFilters}
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Payment Type Quick Filter Pills */}
          <div className={styles.typePillsRow} role="group" aria-label="Filter by payment type">
            <button
              type="button"
              className={`${styles.typePillBtn} ${
                filters.paymentType === '' ? styles.typePillBtnActive : ''
              }`}
              onClick={() => handleFilterChange('paymentType', '')}
            >
              All Types
            </button>
            {PAYMENT_TYPES.map((type) => {
              const active = filters.paymentType === type;
              return (
                <button
                  key={type}
                  type="button"
                  className={`${styles.typePillBtn} ${
                    active ? styles.typePillBtnActive : ''
                  }`}
                  onClick={() =>
                    handleFilterChange('paymentType', active ? '' : type)
                  }
                >
                  <PaymentTypeIcon type={type} size={18} />
                  <span>{type}</span>
                </button>
              );
            })}
          </div>

          {showAdvanced && (
            <div className={styles.filterGrid}>
              {FILTER_INPUTS.map(({ key, label, placeholder }) => (
                <div className={styles.filterField} key={key}>
                  <label htmlFor={`filter-${key}`} className={styles.filterLabel}>
                    {label}
                  </label>
                  <input
                    id={`filter-${key}`}
                    type="text"
                    className={styles.filterInput}
                    placeholder={placeholder}
                    value={filters[key]}
                    onChange={(e) => handleFilterChange(key, e.target.value)}
                  />
                </div>
              ))}
            </div>
          )}

          {activeFilters.length > 0 && (
            <div className={styles.activeChipsRow}>
              {activeFilters.map(([key, value]) => (
                <span key={key} className={styles.activeChip}>
                  <span>
                    {FILTER_LABELS[key] || key}: <strong>{value}</strong>
                  </span>
                  <button
                    type="button"
                    className={styles.chipClearBtn}
                    onClick={() => handleFilterChange(key, '')}
                    aria-label={`Clear ${key} filter`}
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {isLoading ? (
          <LoadingCards count={4} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadAdminPayments} />
        ) : payments.length === 0 ? (
          <EmptyState
            title="No matching payment records"
            message="Try adjusting or resetting your search and filter criteria."
            actionLabel="Reset Filters"
            onAction={handleResetFilters}
          />
        ) : (
          <>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Payment Type</th>
                    <th>Payment Details</th>
                    <th>Updated</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment._id}>
                      <td>
                        <div className={styles.userCell}>
                          <span className={styles.userAvatar}>
                            {payment.user?.username?.charAt(0) || 'U'}
                          </span>
                          <div className={styles.userTextCol}>
                            <span className={styles.userName}>
                              {payment.user?.username || 'Unknown'}
                            </span>
                            <span className={styles.userEmail}>
                              {payment.user?.email || '—'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={styles.typeCell}>
                          <PaymentTypeIcon type={payment.paymentType} size={22} />
                          <span className={styles.blueBadge}>
                            {payment.paymentType}
                          </span>
                        </span>
                      </td>
                      <td>{renderDetails(payment)}</td>
                      <td className={styles.userEmail}>
                        {new Date(
                          payment.updatedAt || payment.createdAt
                        ).toLocaleDateString()}
                      </td>
                      <td>
                        <button
                          type="button"
                          className={styles.viewBtn}
                          onClick={() => setInspectedPayment(payment)}
                        >
                          <Eye size={13} />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.mobileCards}>
              {payments.map((payment) => (
                <article className={styles.mobileCard} key={payment._id}>
                  <div className={styles.mobileCardTop}>
                    <div className={styles.userCell}>
                      <span className={styles.userAvatar}>
                        {payment.user?.username?.charAt(0) || 'U'}
                      </span>
                      <div className={styles.userTextCol}>
                        <span className={styles.userName}>
                          {payment.user?.username || 'Unknown'}
                        </span>
                        <span className={styles.userEmail}>
                          {payment.user?.email || '—'}
                        </span>
                      </div>
                    </div>

                    <span className={styles.typeCell}>
                      <PaymentTypeIcon type={payment.paymentType} size={20} />
                      <span className={styles.blueBadge}>
                        {payment.paymentType}
                      </span>
                    </span>
                  </div>

                  {renderDetails(payment)}

                  <div className={styles.mobileCardFooter}>
                    <span className={styles.userEmail}>
                      Updated{' '}
                      {new Date(
                        payment.updatedAt || payment.createdAt
                      ).toLocaleDateString()}
                    </span>
                    <button
                      type="button"
                      className={styles.viewBtn}
                      onClick={() => setInspectedPayment(payment)}
                    >
                      <Eye size={13} />
                      <span>View</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className={styles.paginationBar}>
              <span className={styles.pageInfo}>
                Page {pagination.page} of {Math.max(1, pagination.totalPages)} •{' '}
                {pagination.total} total
              </span>

              <div className={styles.pageControls}>
                <select
                  aria-label="Rows per page"
                  className={styles.filterSelect}
                  style={{ width: 'auto' }}
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value));
                    setPage(1);
                  }}
                >
                  <option value={10}>10 / page</option>
                  <option value={20}>20 / page</option>
                  <option value={50}>50 / page</option>
                </select>

                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </main>

      {inspectedPayment && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspectedPayment(null);
          }}
        >
          <div className={styles.modalSheet}>
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleRow}>
                <PaymentTypeIcon
                  type={inspectedPayment.paymentType}
                  size={24}
                />
                <h3 className={styles.modalTitle}>
                  {inspectedPayment.paymentType} Payment Details
                </h3>
              </div>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={() => setInspectedPayment(null)}
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.modalUserBox}>
              <div className={styles.userCell}>
                <span className={styles.userAvatar}>
                  {inspectedPayment.user?.username?.charAt(0) || 'U'}
                </span>
                <div className={styles.userTextCol}>
                  <span className={styles.userName}>
                    {inspectedPayment.user?.username || 'Unknown'}
                  </span>
                  <span className={styles.userEmail}>
                    {inspectedPayment.user?.email || '—'}
                  </span>
                </div>
              </div>
              <span className={styles.blueBadge}>
                {inspectedPayment.paymentType}
              </span>
            </div>

            <div className={styles.modalDetailsCard}>
              {(PAYMENT_TYPE_FIELDS[inspectedPayment.paymentType] || []).map(
                (fieldKey) => {
                  const val = inspectedPayment[fieldKey] || '';
                  const copyKey = `modal-${inspectedPayment._id}-${fieldKey}`;
                  return (
                    <div className={styles.modalFieldRow} key={fieldKey}>
                      <span className={styles.modalFieldLabel}>
                        {FIELD_DEFINITIONS[fieldKey]?.label}
                      </span>
                      <span className={styles.modalFieldValGroup}>
                        <span className={styles.modalFieldVal}>{val}</span>
                        <button
                          type="button"
                          className={styles.copyBtn}
                          onClick={() => handleCopy(copyKey, val)}
                          aria-label={`Copy ${FIELD_DEFINITIONS[fieldKey]?.label}`}
                        >
                          {copiedId === copyKey ? (
                            <Check size={14} color="#16a34a" />
                          ) : (
                            <Copy size={14} />
                          )}
                        </button>
                      </span>
                    </div>
                  );
                }
              )}
              <div className={styles.modalFieldRow}>
                <span className={styles.modalFieldLabel}>Created At</span>
                <span className={styles.modalFieldVal}>
                  {new Date(inspectedPayment.createdAt).toLocaleString()}
                </span>
              </div>
              <div className={styles.modalFieldRow}>
                <span className={styles.modalFieldLabel}>Updated At</span>
                <span className={styles.modalFieldVal}>
                  {new Date(
                    inspectedPayment.updatedAt || inspectedPayment.createdAt
                  ).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
