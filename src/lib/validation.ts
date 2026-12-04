import { ContactFormData, ContactFormErrors } from '../types';

export function validateContactForm(data: ContactFormData): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (data.website && data.website.trim().length > 0) {
    errors.website = 'Automated spam submission detected.';
  }

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid business email address.';
  }

  if (data.phone && data.phone.trim().length > 0) {
    const cleaned = data.phone.trim();
    const phoneRegex = /^\+?[0-9\s\-().]{7,20}$/;
    if (!phoneRegex.test(cleaned)) {
      errors.phone = 'Please provide a valid phone number (7–20 digits) or leave blank.';
    }
  }

  if (!data.projectType || !data.projectType.trim()) {
    errors.projectType = 'Please select a primary project type.';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Please provide at least 10 characters describing your project requirements.';
  }

  if (!data.privacyConsent) {
    errors.privacyConsent = 'You must accept the privacy terms to submit your enquiry.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
