import type { JSX } from "react";
import {
  Content as AccordionContent,
  Header as AccordionHeader,
  Item as AccordionItem,
  Root as AccordionRoot,
  Trigger as AccordionTrigger,
} from "@radix-ui/react-accordion";
import { ArrowUpRight, Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: ReadonlyArray<FaqItem> = [
  {
    question: "How accurate is the Destiny Blueprint?",
    answer:
      "We combine Vedic birth-chart calculation, palm-line analysis, and numerology into one unified reading. Insights are grounded in classical principles and presented as clear, practical guidance—not vague guesses.",
  },
  {
    question: "Is my palm photo safe?",
    answer:
      "Yes. Palm photos are used only to generate your reading and are deleted afterward. Your privacy is protected throughout the process.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Your complete Destiny Blueprint is prepared as a premium PDF after you submit your birth details, palm photos, and questions. Most reports are ready shortly after submission.",
  },
  {
    question: "What do I need to provide?",
    answer:
      "Your date, time, and place of birth; clear photos of both palms; and up to 10 personal questions you want answered.",
  },
  {
    question: "What if I am not satisfied?",
    answer:
      "If you are not happy with your reading, contact us within 7 days and we will refund you in full.",
  },
  {
    question: "What is inside the full report?",
    answer:
      "Kundli charts (D1 & D9), a Mahadasha timeline, palmistry, numerology, combined destiny analysis, and answers to your 10 personal questions—delivered as a premium PDF.",
  },
];

export function FaqSection(): JSX.Element {
  return (
    <section aria-labelledby="faq-title" className="content-section faq-section" id="faq">
      <div className="section-inner">
        <div className="faq-header">
          <div className="faq-header-copy">
            <p className="faq-header-lead">Got questions?</p>
            <p className="faq-header-sub">Say less, we’ve got answers on your Blueprint.</p>
          </div>
          <a className="faq-heading-link" href="#begin-reading">
            <h2 className="faq-display-title" id="faq-title">
              FAQ’s
            </h2>
            <ArrowUpRight aria-hidden="true" className="faq-heading-arrow" size={40} strokeWidth={1.35} />
          </a>
        </div>

        <AccordionRoot
          className="faq-accordion-list"
          collapsible
          defaultValue="faq-0"
          type="single"
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              className="faq-accordion-item"
              key={item.question}
              value={`faq-${index}`}
            >
              <AccordionHeader className="faq-accordion-header">
                <AccordionTrigger className="faq-accordion-trigger">
                  <span>{item.question}</span>
                  <Plus aria-hidden="true" className="faq-plus-icon" size={20} strokeWidth={1.5} />
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionContent className="faq-accordion-content">
                <div className="faq-answer-row">
                  <p className="faq-answer-text">{item.answer}</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </AccordionRoot>
      </div>
    </section>
  );
}
