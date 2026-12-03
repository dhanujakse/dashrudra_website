import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Copy, Send } from 'lucide-react';
import {
  submitContactEnquiry,
  type ContactFormPayload,
  type ContactSubmissionResult,
} from '../services/contactService';
import './ContactForm.css';

type FormErrors = Partial<Record<keyof ContactFormPayload, string>>;

const INITIAL_VALUES: ContactFormPayload = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  businessDescription: '',
  automationGoal: '',
  message: '',
};

function validateForm(values: ContactFormPayload): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.businessName.trim()) {
    errors.businessName = 'Please enter your business name.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (values.phone.trim() && !/^[+\d\s().-]{7,22}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!values.businessDescription.trim()) {
    errors.businessDescription = 'Tell us briefly what your business does.';
  }

  if (!values.automationGoal.trim()) {
    errors.automationGoal = 'Describe the workflow or task you would like to simplify.';
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = (field: keyof ContactFormPayload, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (result) {
      setResult(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.getElementById(`contact-${firstErrorField}`);
      el?.focus();
      return;
    }

    setSubmitting(true);
    setResult(null);

    const outcome = await submitContactEnquiry(values);
    setSubmitting(false);
    setResult(outcome);

    if (outcome.status === 'sent') {
      setValues(INITIAL_VALUES);
      setErrors({});
    }
  };

  const handleCopySummary = async () => {
    const summary = [
      `Name: ${values.fullName}`,
      `Business: ${values.businessName}`,
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : null,
      `What the business does: ${values.businessDescription}`,
      `What to automate: ${values.automationGoal}`,
      values.message ? `Additional message: ${values.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="contact-fullName" className="contact-form__label">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={`contact-form__input ${errors.fullName ? 'has-error' : ''}`}
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
          />
          {errors.fullName && (
            <p id="error-fullName" className="contact-form__error" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-businessName" className="contact-form__label">
            Business name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? 'error-businessName' : undefined}
            className={`contact-form__input ${errors.businessName ? 'has-error' : ''}`}
            placeholder="Your company or business"
            value={values.businessName}
            onChange={(e) => updateField('businessName', e.target.value)}
          />
          {errors.businessName && (
            <p id="error-businessName" className="contact-form__error" role="alert">
              {errors.businessName}
            </p>
          )}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="contact-email" className="contact-form__label">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`contact-form__input ${errors.email ? 'has-error' : ''}`}
            placeholder="you@yourbusiness.com"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
          {errors.email && (
            <p id="error-email" className="contact-form__error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-phone" className="contact-form__label">
            Phone number <span className="contact-form__optional">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className={`contact-form__input ${errors.phone ? 'has-error' : ''}`}
            placeholder="Optional direct number"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
          {errors.phone && (
            <p id="error-phone" className="contact-form__error" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-businessDescription" className="contact-form__label">
          What does your business do? <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-businessDescription"
          name="businessDescription"
          type="text"
          required
          aria-invalid={Boolean(errors.businessDescription)}
          aria-describedby={errors.businessDescription ? 'error-businessDescription' : undefined}
          className={`contact-form__input ${errors.businessDescription ? 'has-error' : ''}`}
          placeholder="For example: wholesale distribution, local service team, online retail"
          value={values.businessDescription}
          onChange={(e) => updateField('businessDescription', e.target.value)}
        />
        {errors.businessDescription && (
          <p id="error-businessDescription" className="contact-form__error" role="alert">
            {errors.businessDescription}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-automationGoal" className="contact-form__label">
          What would you like to automate? <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-automationGoal"
          name="automationGoal"
          rows={3}
          required
          aria-invalid={Boolean(errors.automationGoal)}
          aria-describedby={errors.automationGoal ? 'error-automationGoal' : undefined}
          className={`contact-form__textarea ${errors.automationGoal ? 'has-error' : ''}`}
          placeholder="Describe the manual steps, spreadsheets, customer follow-ups, or tools you want connected"
          value={values.automationGoal}
          onChange={(e) => updateField('automationGoal', e.target.value)}
        />
        {errors.automationGoal && (
          <p id="error-automationGoal" className="contact-form__error" role="alert">
            {errors.automationGoal}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-message" className="contact-form__label">
          Additional message <span className="contact-form__optional">(optional)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          className="contact-form__textarea"
          placeholder="Share any timeline, current software tools, or questions you already have"
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
        />
      </div>

      {result && (
        <div
          className={`contact-form__status contact-form__status--${result.status}`}
          role="status"
          aria-live="polite"
        >
          <div className="contact-form__status-head">
            {result.status === 'sent' ? (
              <CheckCircle2 size={18} aria-hidden="true" />
            ) : (
              <AlertCircle size={18} aria-hidden="true" />
            )}
            <p>{result.message}</p>
          </div>

          {result.status !== 'sent' && (
            <button
              type="button"
              className="btn btn-secondary contact-form__copy-btn"
              onClick={handleCopySummary}
            >
              <Copy size={15} aria-hidden="true" />
              {copied ? 'Enquiry summary copied' : 'Copy enquiry summary'}
            </button>
          )}
        </div>
      )}

      <div className="contact-form__actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Sending enquiry...' : 'Send Enquiry'}
          <Send size={16} aria-hidden="true" />
        </button>
        <p className="contact-form__hint">Fields marked * are required.</p>
      </div>
    </form>
  );
}
