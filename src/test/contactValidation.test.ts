import { describe, it, expect } from 'vitest';
import { validateContactForm } from '../lib/validation';
import { ContactFormData } from '../types';

describe('Contact Form Validation', () => {
  it('fails when required fields are empty', () => {
    const emptyData: ContactFormData = {
      name: '',
      email: '',
      projectType: '',
      message: '',
      privacyConsent: false,
    };

    const { isValid, errors } = validateContactForm(emptyData);

    expect(isValid).toBe(false);
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.projectType).toBeDefined();
    expect(errors.message).toBeDefined();
    expect(errors.privacyConsent).toBeDefined();
  });

  it('fails when email is invalid', () => {
    const invalidEmailData: ContactFormData = {
      name: 'Maya Patel',
      email: 'invalid-email-address',
      projectType: 'Web Application Development',
      message: 'Looking to build an enterprise platform.',
      privacyConsent: true,
    };

    const { isValid, errors } = validateContactForm(invalidEmailData);

    expect(isValid).toBe(false);
    expect(errors.email).toContain('valid business email');
  });

  it('fails when message is too short', () => {
    const shortMessageData: ContactFormData = {
      name: 'Maya Patel',
      email: 'maya@company.com',
      projectType: 'Web Application Development',
      message: 'Hi',
      privacyConsent: true,
    };

    const { isValid, errors } = validateContactForm(shortMessageData);

    expect(isValid).toBe(false);
    expect(errors.message).toContain('at least 10 characters');
  });

  it('fails when privacy consent is not checked', () => {
    const noConsentData: ContactFormData = {
      name: 'Maya Patel',
      email: 'maya@company.com',
      projectType: 'Web Application Development',
      message: 'Looking to build an enterprise platform with React.',
      privacyConsent: false,
    };

    const { isValid, errors } = validateContactForm(noConsentData);

    expect(isValid).toBe(false);
    expect(errors.privacyConsent).toBeDefined();
  });

  it('passes when all required fields are valid and consent is true', () => {
    const validData: ContactFormData = {
      name: 'Maya Patel',
      email: 'maya@company.com',
      company: 'Patel Enterprise',
      projectType: 'AI Integration & WebGPU',
      budget: '$15,000 – $30,000',
      message: 'We want to integrate browser-local AI into our analytics portal.',
      privacyConsent: true,
    };

    const { isValid, errors } = validateContactForm(validData);

    expect(isValid).toBe(true);
    expect(Object.keys(errors).length).toBe(0);
  });

  it('rejects invalid phone formats and tripped honeypot spam fields', () => {
    const invalidPhoneData: ContactFormData = {
      name: 'Maya Patel',
      email: 'maya@company.com',
      phone: 'abc',
      projectType: 'Basic Website',
      message: 'Need a clean 5-page responsive business website.',
      privacyConsent: true,
    };

    const phoneResult = validateContactForm(invalidPhoneData);
    expect(phoneResult.isValid).toBe(false);
    expect(phoneResult.errors.phone).toBeDefined();

    const spamData: ContactFormData = {
      name: 'Bot User',
      email: 'bot@spam.example',
      phone: '+91 98765 43210',
      projectType: 'Basic Website',
      message: 'Automated message exceeding ten chars.',
      privacyConsent: true,
      website: 'https://spam-link.example',
    };

    const spamResult = validateContactForm(spamData);
    expect(spamResult.isValid).toBe(false);
    expect(spamResult.errors.website).toBeDefined();
  });
});
