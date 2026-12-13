import { useState } from 'react';
import plusIcon from '../../../assets/brand/plus.svg';

const faqs = [
  {
    question: "Where are Sri Jayabhoomi's ventures located?",
    answer:
      'We have three residential open-plot ventures in the Mancherial area: Luxettipet, Mandamarri, and our 24-acre development in Bhimaram.',
  },
  {
    question: 'What is planned at the 24-acre Bhimaram venture?',
    answer:
      'The 24-acre Bhimaram development allocates 16 acres for residential open plots, 4 acres for a planned resort, and 4 acres for planned cottages on 250 sq yd plots.',
  },
  {
    question: 'Can I inspect the layout plans and plot boundaries on site?',
    answer:
      'Yes. Every site is demarcated with physical survey markers and internal road access so you can walk the ground and review the layout plan in person.',
  },
  {
    question: 'How do I book a guided site visit?',
    answer:
      'Use our Contact page to select your preferred venture and submit a site visit enquiry, or reach our Mancherial sales office directly once contact details are published.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="home-faq" aria-labelledby="home-faq-heading">
      <div className="container container--narrow">
        <div className="home-faq__header">
          <p className="eyebrow">COMMON QUESTIONS</p>
          <h2 id="home-faq-heading" className="heading-display home-faq__title">
            Frequently Asked <em className="heading-italic-gold">Questions</em>
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.question}</span>
                  <img
                    src={plusIcon}
                    alt=""
                    width={24}
                    height={24}
                    className={`faq-item__icon${isOpen ? ' faq-item__icon--open' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="faq-item__answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
