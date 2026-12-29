export const PAYMENT_TYPES = ['Bank', 'Paytm', 'UPI', 'PayPal', 'USDT'];

export const PAYMENT_TYPE_FIELDS = {
  Bank: ['accountHolderName', 'bankName', 'accountNumber', 'ifscCode', 'branchName'],
  Paytm: ['paytmNumber'],
  UPI: ['upiId'],
  PayPal: ['paypalEmail'],
  USDT: ['usdtAddress'],
};

export const PAYMENT_TYPE_META = {
  Bank: {
    label: 'Bank',
    subtitle: 'NEFT / IMPS / RTGS Transfer',
    accent: '#3b82f6',
    badgeBg: 'rgba(59, 130, 246, 0.14)',
    badgeBorder: 'rgba(59, 130, 246, 0.4)',
  },
  Paytm: {
    label: 'Paytm',
    subtitle: 'Paytm Wallet / Number',
    accent: '#06b6d4',
    badgeBg: 'rgba(6, 182, 212, 0.14)',
    badgeBorder: 'rgba(6, 182, 212, 0.4)',
  },
  UPI: {
    label: 'UPI',
    subtitle: 'Instant VPA Payout',
    accent: '#10b981',
    badgeBg: 'rgba(16, 185, 129, 0.14)',
    badgeBorder: 'rgba(16, 185, 129, 0.4)',
  },
  PayPal: {
    label: 'PayPal',
    subtitle: 'Global Email Transfer',
    accent: '#8b5cf6',
    badgeBg: 'rgba(139, 92, 246, 0.14)',
    badgeBorder: 'rgba(139, 92, 246, 0.4)',
  },
  USDT: {
    label: 'USDT',
    subtitle: 'TRC20 / ERC20 / BEP20',
    accent: '#f59e0b',
    badgeBg: 'rgba(245, 158, 11, 0.14)',
    badgeBorder: 'rgba(245, 158, 11, 0.4)',
  },
};

export const FIELD_DEFINITIONS = {
  accountHolderName: {
    label: 'Account Holder Name',
    placeholder: 'e.g. Rahul Sharma',
    autoComplete: 'name',
    normalize: (val) => val.trim(),
    regex: /^[a-zA-Z][a-zA-Z\s.'-]{1,99}$/,
    message: 'Account holder name must be 2–100 characters and start with a letter',
  },
  bankName: {
    label: 'Bank Name',
    placeholder: 'e.g. State Bank of India',
    normalize: (val) => val.trim(),
    regex: /^[a-zA-Z0-9\s.&'()-]{2,100}$/,
    message: 'Bank name must be 2–100 valid characters',
  },
  accountNumber: {
    label: 'Account Number',
    placeholder: '6 to 20 digits',
    inputMode: 'numeric',
    normalize: (val) => val.trim(),
    regex: /^\d{6,20}$/,
    message: 'Account number must be 6 to 20 digits',
  },
  ifscCode: {
    label: 'IFSC Code',
    placeholder: 'e.g. SBIN0001234',
    normalize: (val) => val.trim().toUpperCase(),
    regex: /^[A-Z]{4}0[A-Z0-9]{6}$/,
    message: 'IFSC code must be 11 characters (e.g. SBIN0001234)',
  },
  branchName: {
    label: 'Branch Name',
    placeholder: 'e.g. MG Road Branch',
    normalize: (val) => val.trim(),
    regex: /^[a-zA-Z0-9\s.,&'()-]{2,100}$/,
    message: 'Branch name must be 2–100 valid characters',
  },
  paytmNumber: {
    label: 'Paytm Number',
    placeholder: '10-digit mobile number (e.g. 9876543210)',
    inputMode: 'tel',
    normalize: (val) => val.trim(),
    regex: /^[6-9]\d{9}$/,
    message: 'Paytm number must be a valid 10-digit Indian mobile number',
  },
  upiId: {
    label: 'UPI ID',
    placeholder: 'e.g. username@okaxis',
    normalize: (val) => val.trim().toLowerCase(),
    regex: /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/,
    message: 'UPI ID must be in a valid format (e.g. username@okaxis)',
  },
  paypalEmail: {
    label: 'PayPal Email Address',
    placeholder: 'e.g. name@example.com',
    inputMode: 'email',
    normalize: (val) => val.trim().toLowerCase(),
    regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: 'PayPal email must be a valid email address',
  },
  usdtAddress: {
    label: 'USDT Wallet Address',
    placeholder: 'TRC20 (T...) or ERC20/BEP20 (0x...)',
    normalize: (val) => val.trim(),
    regex: /^(T[1-9A-HJ-NP-Za-km-z]{33}|0x[a-fA-F0-9]{40})$/,
    message:
      'USDT address must be a valid TRC20 (starts with T, 34 chars) or ERC20/BEP20 (starts with 0x, 42 chars) address',
  },
};

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_.-]{3,30}$/;

export function validateRegister(form) {
  const errors = {};
  const username = (form.username || '').trim();
  const email = (form.email || '').trim().toLowerCase();
  const password = form.password || '';

  if (!username) {
    errors.username = 'Username is required';
  } else if (!USERNAME_REGEX.test(username)) {
    errors.username =
      'Username must be 3–30 characters (letters, numbers, dots, underscores, or hyphens)';
  }

  if (!email) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (password.length > 128) {
    errors.password = 'Password cannot exceed 128 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { username, email, password },
  };
}

export function validateLogin(form) {
  const errors = {};
  const email = (form.email || '').trim().toLowerCase();
  const password = form.password || '';

  if (!email) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { email, password },
  };
}

/**
 * Validate and extract ONLY fields belonging to the selected paymentType.
 */
export function validatePayment(paymentType, form) {
  const errors = {};
  if (!PAYMENT_TYPES.includes(paymentType)) {
    errors.paymentType = 'Please select a valid payment type';
    return { isValid: false, errors, payload: null };
  }

  const fields = PAYMENT_TYPE_FIELDS[paymentType];
  const payload = { paymentType };

  for (const field of fields) {
    const def = FIELD_DEFINITIONS[field];
    const raw = typeof form[field] === 'string' ? form[field] : '';

    if (!raw.trim()) {
      errors[field] = `${def.label} is required`;
      continue;
    }

    const normalized = def.normalize(raw);
    if (!def.regex.test(normalized)) {
      errors[field] = def.message;
      continue;
    }

    payload[field] = normalized;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    payload,
  };
}

export function maskSecret(value, visibleEnd = 4) {
  if (!value) return '';
  if (value.length <= visibleEnd + 2) return value;
  const maskedLen = Math.min(value.length - visibleEnd, 8);
  return `${'•'.repeat(maskedLen)}${value.slice(-visibleEnd)}`;
}
