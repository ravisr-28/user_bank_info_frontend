import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateLogin,
  validatePayment,
  validateRegister,
  maskSecret,
} from '../src/utils/validators.js';

describe('Frontend Validators', () => {
  it('validates registration and login inputs', () => {
    const badReg = validateRegister({ username: 'a', email: 'bad', password: '123' });
    assert.equal(badReg.isValid, false);
    assert.ok(badReg.errors.username);
    assert.ok(badReg.errors.email);
    assert.ok(badReg.errors.password);

    const goodReg = validateRegister({
      username: 'rahul_dev',
      email: 'Rahul@Example.com',
      password: 'password123',
    });
    assert.equal(goodReg.isValid, true);
    assert.equal(goodReg.sanitized.email, 'rahul@example.com');

    const badLogin = validateLogin({ email: 'nope', password: '' });
    assert.equal(badLogin.isValid, false);
  });

  it('validates each payment type and includes only selected type fields', () => {
    const bank = validatePayment('Bank', {
      accountHolderName: 'Rahul Sharma',
      bankName: 'HDFC Bank',
      accountNumber: '123456789012',
      ifscCode: 'hdfc0000123',
      branchName: 'MG Road',
      upiId: 'ignored@upi',
    });
    assert.equal(bank.isValid, true);
    assert.equal(bank.payload.ifscCode, 'HDFC0000123');
    assert.equal(bank.payload.upiId, undefined);

    const badIfsc = validatePayment('Bank', {
      accountHolderName: 'Rahul Sharma',
      bankName: 'HDFC Bank',
      accountNumber: '123456789012',
      ifscCode: 'BAD',
      branchName: 'MG Road',
    });
    assert.equal(badIfsc.isValid, false);
    assert.ok(badIfsc.errors.ifscCode);

    assert.equal(validatePayment('Paytm', { paytmNumber: '9876543210' }).isValid, true);
    assert.equal(validatePayment('Paytm', { paytmNumber: '12345' }).isValid, false);

    assert.equal(validatePayment('UPI', { upiId: 'User@OkAxis' }).payload.upiId, 'user@okaxis');
    assert.equal(validatePayment('UPI', { upiId: 'invalid' }).isValid, false);

    assert.equal(validatePayment('PayPal', { paypalEmail: 'Me@PayPal.com' }).isValid, true);
    assert.equal(validatePayment('PayPal', { paypalEmail: 'bad' }).isValid, false);

    assert.equal(
      validatePayment('USDT', { usdtAddress: 'TNPeeaaFB7K9cmo4uQpcU32zGK8G1NYqeL' }).isValid,
      true
    );
    assert.equal(
      validatePayment('USDT', { usdtAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' }).isValid,
      true
    );
    assert.equal(validatePayment('USDT', { usdtAddress: 'not-wallet' }).isValid, false);
  });

  it('masks account numbers cleanly', () => {
    assert.equal(maskSecret('123456789012', 4), '••••••••9012');
  });
});
