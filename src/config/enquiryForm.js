const formResponseUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLScBvlKHakmP__PZpqS450GJ7Im_gMuQM8ix8jNkUvNoeeSPoA/formResponse?embedded=true';

const ventureOptions = {
  bhimaram: 'Vihanga [Bhimaram]',
  mandamarri: 'Maruthi Township [Luxettipet]',
  luxettipet: 'Suvignya Enclave [Luxettipet]',
  unsure: 'Not Sure Yet',
};

export const SITE_VISIT = 'site-visit';

const reasonOptions = {
  [SITE_VISIT]: 'Book a site visit',
  pricing: 'Get pricing and availability',
  'layout-plan': 'Request a layout plan',
  general: 'General Enquriy',
};

export function normalizeOfficeEnquiryMobile(value) {
  const digits = value.replace(/\D/g, '');
  return /^91\d{10}$/.test(digits) ? digits.slice(2) : digits;
}

let nextResponseFrame = 0;

export function sendEnquiryToGoogle({ name, mobile, venture, reason, notes = '', visitDate = '' }) {
  const additionalNotes = [
    reason === SITE_VISIT && visitDate ? 'Preferred visit date: ' + visitDate : '',
    notes.trim(),
  ].filter(Boolean).join('\n');

  const fields = {
    'entry.1083343004': name.trim(),
    'entry.825285252': normalizeOfficeEnquiryMobile(mobile),
    'entry.678504194': ventureOptions[venture],
    'entry.1899991423': reasonOptions[reason],
    'entry.1235912124': additionalNotes,
  };

  return new Promise((resolve, reject) => {
    const responseFrame = document.createElement('iframe');
    responseFrame.name = 'enquiry-response-' + nextResponseFrame++;
    responseFrame.hidden = true;
    responseFrame.title = 'Enquiry submission response';

    const submission = document.createElement('form');
    submission.method = 'POST';
    submission.action = formResponseUrl;
    submission.target = responseFrame.name;
    submission.hidden = true;

    for (const [field, value] of Object.entries(fields)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = field;
      input.value = value;
      submission.append(input);
    }

    function cleanup() {
      window.clearTimeout(timeout);
      responseFrame.remove();
      submission.remove();
    }

    function fail() {
      cleanup();
      reject(new Error('No response from Google Forms.'));
    }

    const timeout = window.setTimeout(fail, 15000);
    responseFrame.addEventListener('error', fail, { once: true });
    responseFrame.addEventListener('load', () => {
      try {
        if (responseFrame.contentWindow?.location.href === 'about:blank') return;
      } catch {
        // Google is cross-origin. The response loaded but its content is private.
      }
      cleanup();
      resolve();
    });

    try {
      document.body.append(responseFrame, submission);
      submission.submit();
    } catch {
      fail();
    }
  });
}
