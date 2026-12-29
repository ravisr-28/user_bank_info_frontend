import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  FIELD_DEFINITIONS,
  PAYMENT_TYPE_FIELDS,
  validatePayment,
} from '../utils/validators';
import { PaymentTypeIcon } from './PaymentTypeIcon';
import styles from './PaymentFormModal.module.css';

const EMPTY_FORM = {
  accountHolderName: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  branchName: '',
  paytmNumber: '',
  upiId: '',
  paypalEmail: '',
  usdtAddress: '',
};

const SHEET_TITLES = {
  Bank: {
    add: 'Add Bank',
    update: 'Update Bank',
    ctaAdd: 'Add Bank',
    ctaUpdate: 'Update Bank',
  },
  Paytm: {
    add: 'Add Paytm Number',
    update: 'Update Paytm Number',
    ctaAdd: 'Add Paytm',
    ctaUpdate: 'Update Paytm',
  },
  UPI: {
    add: 'Add UPI ID',
    update: 'Update UPI ID',
    ctaAdd: 'Add UPI',
    ctaUpdate: 'Update UPI',
  },
  PayPal: {
    add: 'Add PayPal Email',
    update: 'Update PayPal Email',
    ctaAdd: 'Add PayPal',
    ctaUpdate: 'Update PayPal',
  },
  USDT: {
    add: 'Add USDT Address',
    update: 'Update USDT Address',
    ctaAdd: 'Add USDT',
    ctaUpdate: 'Update USDT',
  },
};

const CONFIRM_TARGET = {
  Bank: { field: 'accountNumber', label: 'Confirm Account Number' },
  Paytm: { field: 'paytmNumber', label: 'Confirm Paytm Number' },
  UPI: { field: 'upiId', label: 'Confirm UPI ID' },
  PayPal: { field: 'paypalEmail', label: 'Confirm PayPal Email' },
  USDT: { field: 'usdtAddress', label: 'Confirm USDT Address' },
};

const FIELD_ICONS = {
  bankName: 'Bank',
  accountHolderName: 'holder',
  accountNumber: 'account',
  ifscCode: 'ifsc',
  branchName: 'branch',
  paytmNumber: 'Paytm',
  upiId: 'UPI',
  paypalEmail: 'PayPal',
  usdtAddress: 'USDT',
};

export function PaymentFormModal({
  isOpen,
  selectedType = 'Bank',
  initialPayment = null,
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(initialPayment);
  const activeType = initialPayment?.paymentType || selectedType || 'Bank';

  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [confirmValue, setConfirmValue] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (initialPayment) {
      setFormValues({
        ...EMPTY_FORM,
        accountHolderName: initialPayment.accountHolderName || '',
        bankName: initialPayment.bankName || '',
        accountNumber: initialPayment.accountNumber || '',
        ifscCode: initialPayment.ifscCode || '',
        branchName: initialPayment.branchName || '',
        paytmNumber: initialPayment.paytmNumber || '',
        upiId: initialPayment.upiId || '',
        paypalEmail: initialPayment.paypalEmail || '',
        usdtAddress: initialPayment.usdtAddress || '',
      });
      const target = CONFIRM_TARGET[activeType];
      setConfirmValue(target ? initialPayment[target.field] || '' : '');
    } else {
      setFormValues(EMPTY_FORM);
      setConfirmValue('');
    }

    setFieldErrors({});
    setServerError('');
  }, [isOpen, initialPayment, activeType]);

  if (!isOpen) return null;

  const titleMeta = SHEET_TITLES[activeType] || SHEET_TITLES.Bank;
  const activeFields =
    activeType === 'Bank'
      ? ['bankName', 'accountHolderName', 'accountNumber', 'ifscCode', 'branchName']
      : PAYMENT_TYPE_FIELDS[activeType] || [];
  const confirmMeta = CONFIRM_TARGET[activeType];

  const handleFieldChange = (fieldKey, value) => {
    setFormValues((prev) => ({ ...prev, [fieldKey]: value }));
    if (fieldErrors[fieldKey]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldKey];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const { isValid, errors, payload } = validatePayment(activeType, formValues);
    const nextErrors = { ...errors };

    if (!isEditing && confirmMeta) {
      const primaryDef = FIELD_DEFINITIONS[confirmMeta.field];
      const primaryVal = primaryDef.normalize(formValues[confirmMeta.field] || '');
      const confirmedVal = primaryDef.normalize(confirmValue || '');
      if (!confirmedVal) {
        nextErrors.__confirm = `${confirmMeta.label} is required`;
      } else if (primaryVal !== confirmedVal) {
        nextErrors.__confirm = `${confirmMeta.label} does not match`;
      }
    }

    if (!isValid || Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(payload);
      onClose();
    } catch (err) {
      if (err.errors && typeof err.errors === 'object') {
        setFieldErrors(err.errors);
      }
      setServerError(err.message || 'Failed to save payment method');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.sheetContainer}>
        <div className={styles.closeBtnRow}>
          <button
            type="button"
            className={styles.floatingCloseBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <div className={styles.sheet}>
          <div className={styles.dragHandle} />

          <div className={styles.sheetHeader}>
            <h2 className={styles.sheetTitle}>
              {isEditing ? titleMeta.update : titleMeta.add}
            </h2>
            <PaymentTypeIcon type={activeType} size={28} />
          </div>

          {serverError && (
            <div className={styles.formErrorBanner}>{serverError}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldList}>
              {activeFields.map((fieldKey) => {
                const def = FIELD_DEFINITIONS[fieldKey];
                const error = fieldErrors[fieldKey];
                return (
                  <div className={styles.inputWrapper} key={fieldKey}>
                    {isEditing && (
                      <label htmlFor={`field-${fieldKey}`} className={styles.floatingLabel}>
                        Enter {def.label}
                      </label>
                    )}
                    <div
                      className={`${styles.inputBox} ${
                        error ? styles.inputBoxError : ''
                      }`}
                    >
                      <PaymentTypeIcon
                        type={FIELD_ICONS[fieldKey] || activeType}
                        size={22}
                      />
                      <input
                        id={`field-${fieldKey}`}
                        type="text"
                        inputMode={def.inputMode || 'text'}
                        placeholder={`Enter ${def.label}`}
                        value={formValues[fieldKey]}
                        onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                        className={styles.textInput}
                        autoComplete={def.autoComplete || 'off'}
                      />
                    </div>
                    {error && <span className={styles.errorText}>{error}</span>}
                  </div>
                );
              })}

              {!isEditing && confirmMeta && (
                <div className={styles.inputWrapper}>
                  <div
                    className={`${styles.inputBox} ${
                      fieldErrors.__confirm ? styles.inputBoxError : ''
                    }`}
                  >
                    <PaymentTypeIcon type="confirm" size={22} />
                    <input
                      id="field-confirm"
                      type="text"
                      inputMode={
                        FIELD_DEFINITIONS[confirmMeta.field]?.inputMode || 'text'
                      }
                      placeholder={confirmMeta.label}
                      value={confirmValue}
                      onChange={(e) => {
                        setConfirmValue(e.target.value);
                        if (fieldErrors.__confirm) {
                          setFieldErrors((prev) => {
                            const next = { ...prev };
                            delete next.__confirm;
                            return next;
                          });
                        }
                      }}
                      className={styles.textInput}
                      autoComplete="off"
                    />
                  </div>
                  {fieldErrors.__confirm && (
                    <span className={styles.errorText}>
                      {fieldErrors.__confirm}
                    </span>
                  )}
                </div>
              )}
            </div>

            <button
              type="submit"
              className={styles.greenBtn}
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : isEditing
                  ? titleMeta.ctaUpdate
                  : titleMeta.ctaAdd}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
