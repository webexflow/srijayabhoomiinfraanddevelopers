import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import chevronDown from '../../assets/brand/chevron-down.svg';
import { getVentureBySlug, ventures } from '../Venture/ventures';

import { normalizeOfficeEnquiryMobile, sendEnquiryToGoogle, SITE_VISIT } from '../../config/enquiryForm';
const enquiryReasons = [
  { value: SITE_VISIT, label: 'Book a site visit' },
  { value: 'pricing', label: 'Get pricing and availability' },
  { value: 'layout-plan', label: 'Request the layout plan' },
  { value: 'general', label: 'General enquiry' },
];

export default function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const queryVenture = searchParams.get('venture');

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedVenture, setSelectedVenture] = useState(
    getVentureBySlug(queryVenture)?.slug ?? 'unsure'
  );
  const [enquiryReason, setEnquiryReason] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionNotice, setSubmissionNotice] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const confirmationHeading = useRef(null);

  useEffect(() => {
    if (submitted) confirmationHeading.current?.focus();
  }, [submitted]);

  useEffect(() => {
    setSelectedVenture(getVentureBySlug(queryVenture)?.slug ?? 'unsure');
  }, [queryVenture]);

  function validate() {
    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = normalizeOfficeEnquiryMobile(mobileNumber);
    if (digitsOnly.length !== 10) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!enquiryReason) {
      nextErrors.enquiryReason = 'Please select how we can help.';
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmissionNotice('');
      const firstInvalidId = validationErrors.fullName
        ? 'enquiry-full-name'
        : validationErrors.mobileNumber
          ? 'enquiry-mobile-number'
          : 'enquiry-reason';
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const visitDate = new FormData(event.currentTarget).get('preferredVisitDate') ?? '';
    setSubmitting(true);
    setSubmissionNotice('');
    try {
      await sendEnquiryToGoogle({
        name: fullName,
        mobile: mobileNumber,
        venture: selectedVenture,
        reason: enquiryReason,
        notes: message,
        visitDate,
      });
      setSubmitted(true);
    } catch {
      setSubmissionNotice('We couldn’t confirm your submission. Please call or WhatsApp the sales office.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section
        className="enquiry-confirmation"
        aria-labelledby="enquiry-confirmation-heading"
      >
        <span className="enquiry-confirmation__icon material-icon" aria-hidden="true">check</span>
        <h2
          id="enquiry-confirmation-heading"
          className="heading-display enquiry-confirmation__title"
          ref={confirmationHeading}
          tabIndex={-1}
        >
          Thank you for your enquiry
        </h2>
        <p>Your enquiry has been submitted. Our sales team will contact you within a short time.</p>
      </section>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="enquiry-full-name" className="form-field__label">
          Full Name
        </label>
        <input
          id="enquiry-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) {
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'enquiry-full-name-error' : undefined}
          className={`form-field__control${
            errors.fullName ? ' form-field__control--error' : ''
          }`}
        />
        {errors.fullName && (
          <p
            id="enquiry-full-name-error"
            role="alert"
            className="form-field__error"
          >
            {errors.fullName}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="enquiry-mobile-number" className="form-field__label">
          Mobile Number
        </label>
        <input
          id="enquiry-mobile-number"
          name="mobileNumber"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          placeholder="Enter 10-digit mobile number"
          value={mobileNumber}
          onChange={(e) => {
            setMobileNumber(e.target.value);
            if (errors.mobileNumber) {
              setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.mobileNumber)}
          aria-describedby={
            errors.mobileNumber ? 'enquiry-mobile-number-error' : undefined
          }
          className={`form-field__control${
            errors.mobileNumber ? ' form-field__control--error' : ''
          }`}
        />
        {errors.mobileNumber && (
          <p
            id="enquiry-mobile-number-error"
            role="alert"
            className="form-field__error"
          >
            {errors.mobileNumber}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="enquiry-venture" className="form-field__label">
          Venture of Interest
        </label>
        <div className="form-field__select-wrap">
          <select
            id="enquiry-venture"
            name="venture"
            value={selectedVenture}
            onChange={(e) => setSelectedVenture(e.target.value)}
            className="form-field__control form-field__select"
          >
            <option value="unsure">Not sure yet</option>
            {ventures.map((venture) => (
              <option key={venture.slug} value={venture.slug}>
                {venture.name}
              </option>
            ))}
          </select>
          <img
            src={chevronDown}
            alt=""
            width={24}
            height={24}
            className="form-field__select-icon"
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="enquiry-reason" className="form-field__label">
          How can we help?
        </label>
        <div className="form-field__select-wrap">
          <select
            id="enquiry-reason"
            name="enquiryReason"
            value={enquiryReason}
            required
            onChange={(event) => {
              setEnquiryReason(event.target.value);
              if (errors.enquiryReason) {
                setErrors((prev) => ({ ...prev, enquiryReason: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.enquiryReason)}
            aria-describedby={errors.enquiryReason ? 'enquiry-reason-error' : undefined}
            className={`form-field__control form-field__select${
              errors.enquiryReason ? ' form-field__control--error' : ''
            }`}
          >
            <option value="" disabled>Select a reason</option>
            {enquiryReasons.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <img src={chevronDown} alt="" width={24} height={24} className="form-field__select-icon" />
        </div>
        {errors.enquiryReason && (
          <p id="enquiry-reason-error" role="alert" className="form-field__error">
            {errors.enquiryReason}
          </p>
        )}
      </div>

      {enquiryReason === SITE_VISIT && (
        <div className="form-field">
          <label htmlFor="enquiry-visit-date" className="form-field__label">
            Preferred Visit Date (optional)
          </label>
          <input
            id="enquiry-visit-date"
            name="preferredVisitDate"
            type="date"
            className="form-field__control"
          />
        </div>
      )}

      <div className="form-field enquiry-form__wide">
        <label htmlFor="enquiry-message" className="form-field__label">
          Additional Notes (optional)
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={2}
          placeholder="Plot size, preferred facing, or other questions"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="form-field__control form-field__textarea"
        />
      </div>

      {submissionNotice && (
        <div role="status" className="enquiry-form__notice enquiry-form__wide">
          {submissionNotice}
        </div>
      )}

      <div className="enquiry-form__wide">
        <button type="submit" disabled={submitting} className="btn btn--primary">
          {submitting ? 'Sending…' : 'Send Enquiry'}
        </button>
      </div>
    </form>
  );
}
