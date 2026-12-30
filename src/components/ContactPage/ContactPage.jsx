'use client';
import { useEffect, useState } from 'react';
import { submitEnquiry } from '../../utils/api';
import { Button } from '../Button/Button';
import { MapPinIcon, PhoneIcon } from '../Icons';
import { PageBanner } from '../PageBanner/PageBanner';
import './ContactPage.css';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  product: '',
  message: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!digits || digits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.product) {
    errors.product = 'Please select a product or spare part.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter your requirement details (at least 10 characters).';
  }

  return errors;
}

/**
 * Dedicated /contact page featuring client-side validated enquiry form,
 * company contact details from siteConfig, and a Google Maps embed placeholder.
 */
export function ContactPage({
  contact,
  preselectedProduct = '',
  preselectedNote = '',
  onNavigate,
}) {
  const [values, setValues] = useState(() => ({
    ...INITIAL_FORM,
    product: preselectedProduct || '',
    message: preselectedNote || '',
  }));
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (preselectedProduct || preselectedNote) {
      setValues((prev) => ({
        ...prev,
        product: preselectedProduct || prev.product,
        message: preselectedNote || prev.message,
      }));
    }
  }, [preselectedProduct, preselectedNote]);

  if (!contact) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      setSubmitError('');
      document.getElementById(`enquiry-${errorKeys[0]}`)?.focus();
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitting(true);
    try {
      await submitEnquiry(values);
      setSubmittedData({ ...values, savedToDb: true });
      setValues(INITIAL_FORM);
    } catch (err) {
      if (err.fieldErrors) {
        setErrors(err.fieldErrors);
      } else {
        setSubmitError(err.message || 'Unable to submit enquiry right now. Please try again or call us.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article className="contact-page" aria-labelledby="contact-page-heading">
      <PageBanner
        crumb="Contact"
        eyebrow={contact.eyebrow}
        heading={contact.heading}
        headingId="contact-page-heading"
        intro={contact.intro}
        bannerImage={contact.bannerImage}
        onNavigate={onNavigate}
      />

      <section className="contact-page__body" aria-label="Enquiry form and location">
        <div className="container contact-page__grid">
          <div className="contact-page__form-card">
            <h2 className="contact-page__card-title">Send an Enquiry</h2>

            {submitError && (
              <div className="contact-page__success" role="alert" style={{ borderColor: 'var(--color-danger)' }}>
                <p className="contact-page__success-text">{submitError}</p>
              </div>
            )}

            {submittedData && (
              <div className="contact-page__success" role="status" aria-live="polite">
                <p className="contact-page__success-text">
                  <strong>Thank you, {submittedData.name}.</strong> Your enquiry for{' '}
                  <span>{submittedData.product}</span> is ready to dispatch via WhatsApp or Email,
                  or call us directly at{' '}
                  <a href={contact.phones[0].href}>{contact.phones[0].display}</a>.
                </p>

                <div className="contact-page__success-actions">
                  <Button
                    href={`${contact.whatsappHref}?text=${encodeURIComponent(
                      `Hello SERAC AIR INDIA, Name: ${submittedData.name}, Phone: ${submittedData.phone}, Email: ${submittedData.email}, Product: ${submittedData.product}, Requirement: ${submittedData.message}`
                    )}`}
                    variant="primary"
                    size="sm"
                    showArrow
                  >
                    Send on WhatsApp
                  </Button>
                  <Button
                    href={`mailto:${contact.email}?subject=${encodeURIComponent(
                      `Enquiry: ${submittedData.product}`
                    )}&body=${encodeURIComponent(
                      `Name: ${submittedData.name}\nPhone: ${submittedData.phone}\nEmail: ${submittedData.email}\nProduct: ${submittedData.product}\n\nRequirement:\n${submittedData.message}`
                    )}`}
                    variant="secondary"
                    size="sm"
                  >
                    Send via Email
                  </Button>
                </div>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="enquiry-name" className="contact-form__label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className={`contact-form__input ${errors.name ? 'contact-form__input--error' : ''}`}
                    required
                  />
                  {errors.name && (
                    <span id="err-name" className="contact-form__error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label htmlFor="enquiry-phone" className="contact-form__label">
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="e.g. 92222 14555"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    className={`contact-form__input ${errors.phone ? 'contact-form__input--error' : ''}`}
                    required
                  />
                  {errors.phone && (
                    <span id="err-phone" className="contact-form__error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="enquiry-email" className="contact-form__label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
                    required
                  />
                  {errors.email && (
                    <span id="err-email" className="contact-form__error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label htmlFor="enquiry-product" className="contact-form__label">
                    Product / System <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enquiry-product"
                    name="product"
                    value={values.product}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.product)}
                    aria-describedby={errors.product ? 'err-product' : undefined}
                    className={`contact-form__input ${errors.product ? 'contact-form__input--error' : ''}`}
                    required
                  >
                    <option value="">Select a product...</option>
                    {contact.productOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.product && (
                    <span id="err-product" className="contact-form__error" role="alert">
                      {errors.product}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="enquiry-message" className="contact-form__label">
                  Message / Requirement <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Share required HP, CFM, working pressure, or spare part details..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  className={`contact-form__input contact-form__textarea ${errors.message ? 'contact-form__input--error' : ''}`}
                  required
                />
                {errors.message && (
                  <span id="err-message" className="contact-form__error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="contact-form__submit">
                <Button type="submit" variant="primary" showArrow disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </Button>
              </div>
            </form>
          </div>

          <aside className="contact-page__sidebar">
            <div className="contact-page__info-card">
              <h2 className="contact-page__card-title">Direct Contact</h2>
              <ul className="contact-page__info-list">
                <li>
                  <span className="contact-page__info-label">Address</span>
                  <p className="contact-page__info-val">{contact.address}</p>
                </li>
                <li>
                  <span className="contact-page__info-label">Phone</span>
                  <div className="contact-page__phones">
                    {contact.phones.map((phone) => (
                      <a key={phone.display} href={phone.href} className="contact-page__phone-link">
                        <PhoneIcon />
                        <span>{phone.display}</span>
                      </a>
                    ))}
                  </div>
                </li>
                <li>
                  <span className="contact-page__info-label">Email</span>
                  <a href={`mailto:${contact.email}`} className="contact-page__link">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <span className="contact-page__info-label">Website</span>
                  <a
                    href={`https://${contact.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-page__link"
                  >
                    {contact.website}
                  </a>
                </li>
              </ul>
            </div>

            <div className="contact-page__map-card" aria-label="Plant location map placeholder">
              <div className="contact-page__map-pin">
                <MapPinIcon />
              </div>
              <p className="contact-page__map-title">Google Maps Location</p>
              <p className="contact-page__map-addr">{contact.mapLabel}</p>
              <Button
                href={contact.mapUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="sm"
                showArrow
              >
                Open in Google Maps
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}
