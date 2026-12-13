import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import chevronDown from '../../assets/brand/chevron-down.svg';
import { getVentureBySlug, ventures } from '../Venture/ventures';

const DEFAULT_VENTURE_SLUG = ventures[0].slug;

export default function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const queryVenture = searchParams.get('venture');
  const matchedVenture = getVentureBySlug(queryVenture);

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedVenture, setSelectedVenture] = useState(
    matchedVenture ? matchedVenture.slug : DEFAULT_VENTURE_SLUG
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [unavailableNotice, setUnavailableNotice] = useState('');

  useEffect(() => {
    const updatedMatch = getVentureBySlug(queryVenture);
    if (updatedMatch) {
      setSelectedVenture(updatedMatch.slug);
    } else {
      setSelectedVenture(DEFAULT_VENTURE_SLUG);
    }
  }, [queryVenture]);

  function validate() {
    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length !== 10) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!getVentureBySlug(selectedVenture)) {
      nextErrors.selectedVenture = 'Please select a venture.';
    }

    return nextErrors;
  }

  // Single entry point for the future Google Forms -> Google Sheets integration.
  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setUnavailableNotice('');
      const firstInvalidId = validationErrors.fullName
        ? 'enquiry-full-name'
        : validationErrors.mobileNumber
          ? 'enquiry-mobile-number'
          : 'enquiry-venture';
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    // Integration deferred: do not transmit or store any form data.
    // Preserve all field values and inform the visitor clearly.
    setUnavailableNotice(
      'Online enquiries are not available yet. Your details have not been transmitted or stored — please contact our Sales Office directly once contact details are published.'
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
            aria-invalid={Boolean(errors.selectedVenture)}
            className="form-field__control form-field__select"
          >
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
        <label htmlFor="enquiry-message" className="form-field__label">
          Message (optional)
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          placeholder="Preferred visit date or questions about a venture"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="form-field__control form-field__textarea"
        />
      </div>

      {unavailableNotice && (
        <div role="status" className="enquiry-form__notice">
          {unavailableNotice}
        </div>
      )}

      <div>
        <button type="submit" className="btn btn--primary">
          Send Enquiry
        </button>
      </div>
    </form>
  );
}
