import { useState } from 'react';
import arrowDark from '../../../assets/brand/arrow-dark.svg';
import { ventures } from '../../Venture/ventures';
import { normalizeOfficeEnquiryMobile, sendEnquiryToGoogle, SITE_VISIT } from '../../../config/enquiryForm';

export default function EnquirySplitSection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [venture, setVenture] = useState('unsure');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionNotice, setSubmissionNotice] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = normalizeOfficeEnquiryMobile(phone);
    if (digits.length !== 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmissionNotice('');
      return;
    }

    setSubmitting(true);
    setSubmissionNotice('');
    try {
      await sendEnquiryToGoogle({ name: fullName, mobile: phone, venture, reason: SITE_VISIT });
      setSubmissionNotice('Your enquiry has been submitted.');
    } catch {
      setSubmissionNotice('We couldn’t confirm your submission. Please call or WhatsApp the sales office.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="home-enquiry"
      aria-labelledby="home-enquiry-heading"
    >
      <div className="container">
        <div className="home-enquiry__grid">
          <div className="home-enquiry__copy">
            <p className="eyebrow">FINAL STEP</p>
            <h2 id="home-enquiry-heading" className="heading-display home-enquiry__title">
              Secure Your{' '}
              <em className="heading-italic-gold">Site Visit Today</em>
            </h2>
            <p className="home-enquiry__desc">
              Connect directly with Sri Jayabhoomi Infra Developers for plot
              availability, layout plans, and guided site tours across Mancherial.
            </p>
          </div>

          <div className="home-enquiry__card">
            <form className="home-enquiry__form" onSubmit={handleSubmit} noValidate>
              <div className="home-enquiry__row">
                <div className="quick-field">
                  <label htmlFor="quick-full-name" className="quick-field__label">
                    FULL NAME
                  </label>
                  <input
                    id="quick-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'quick-name-err' : undefined}
                    className={`quick-field__control${
                      errors.fullName ? ' quick-field__control--error' : ''
                    }`}
                  />
                  {errors.fullName && (
                    <p id="quick-name-err" role="alert" className="quick-field__error">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="quick-field">
                  <label htmlFor="quick-phone" className="quick-field__label">
                    PHONE NUMBER
                  </label>
                  <input
                    id="quick-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'quick-phone-err' : undefined}
                    className={`quick-field__control${
                      errors.phone ? ' quick-field__control--error' : ''
                    }`}
                  />
                  {errors.phone && (
                    <p id="quick-phone-err" role="alert" className="quick-field__error">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="quick-field">
                <label htmlFor="quick-venture" className="quick-field__label">
                  WHICH VENTURE INTERESTS YOU?
                </label>
                <select
                  id="quick-venture"
                  name="venture"
                  value={venture}
                  onChange={(e) => setVenture(e.target.value)}
                  className="quick-field__control"
                >
                  <option value="unsure">Not sure yet</option>
                  {ventures.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.shortLabel}
                    </option>
                  ))}
                </select>
              </div>

              {submissionNotice && (
                <div role="status" className="home-enquiry__notice">
                  {submissionNotice}
                </div>
              )}

              <button type="submit" disabled={submitting} className="btn btn--primary" style={{ width: '100%' }}>
                <span>{submitting ? 'Sending…' : 'REQUEST A CALL BACK'}</span>
                <img src={arrowDark} alt="" width={18} height={26} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
