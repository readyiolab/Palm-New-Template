import type { JSX } from "react";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

type TestimonialItem = {
  id: string;
  initials: string;
  name: string;
  handle: string;
  role: string;
  quote: string;
  shortQuote: string;
  rating: number;
};

const testimonials: readonly [
  TestimonialItem,
  TestimonialItem,
  TestimonialItem,
  TestimonialItem,
  TestimonialItem,
] = [
  {
    id: "priya",
    initials: "PS",
    name: "Priya Sharma",
    handle: "@priyasharma",
    role: "Product Lead · Career timing",
    quote:
      "My Destiny Blueprint confirmed what I felt about my career path. The Mahadasha timing helped me make a clear decision instead of second-guessing every move.",
    shortQuote:
      "My Destiny Blueprint confirmed what I felt about my career path and helped me make a clear decision.",
    rating: 5,
  },
  {
    id: "rahul",
    initials: "RM",
    name: "Rahul Mehta",
    handle: "@rahulmehta",
    role: "Architect · Vedic + Palm",
    quote:
      "The Vedic chart and palm insights together felt remarkably accurate. Practical answers I could actually use—not vague predictions I would forget by next week.",
    shortQuote:
      "@AstroPalm brought my Vedic chart and palm insights together with practical clarity I could actually use.",
    rating: 5,
  },
  {
    id: "ananya",
    initials: "AK",
    name: "Ananya Kulkarni",
    handle: "@ananyak",
    role: "Founder · Personal Q&A",
    quote:
      "Clear, respectful guidance. The personalized Q&A in the PDF addressed every question I asked about relationships, timing, and what to focus on next.",
    shortQuote:
      "Clear, respectful guidance. Every personal question in my PDF was answered with real depth and calm.",
    rating: 5,
  },
  {
    id: "vikram",
    initials: "VN",
    name: "Vikram Nair",
    handle: "@vikramnair",
    role: "Design Director · Numerology",
    quote:
      "Seeing my birth chart, palm mounts, and numerology patterns side by side made everything click. It reads like a thoughtful personal dossier you can revisit anytime.",
    shortQuote:
      "Seeing my birth chart, palm mounts, and numerology patterns side by side made everything click.",
    rating: 5,
  },
  {
    id: "meera",
    initials: "MD",
    name: "Meera Deshmukh",
    handle: "@meeradeshmukh",
    role: "Strategy Consultant · Full Blueprint",
    quote:
      "Calm, structured, and deeply personal. Instead of generic horoscopes, the timeline gave me grounded perspective for the next three years of decisions.",
    shortQuote:
      "Calm, structured, and deeply personal—grounded perspective for the years ahead.",
    rating: 5,
  },
];

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

function StarRating({ rating }: { readonly rating: number }): JSX.Element {
  return (
    <div aria-label={`${rating} out of 5 stars`} className="testimonial-stars">
      {STAR_INDICES.map((starIndex) => (
        <Star
          aria-hidden="true"
          className={starIndex < rating ? "testimonial-star is-filled" : "testimonial-star"}
          key={starIndex}
          size={13}
        />
      ))}
    </div>
  );
}

function AstroPalmEmblem(): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className="testimonial-emblem"
      fill="none"
      height="42"
      viewBox="0 0 44 44"
      width="42"
    >
      <circle cx="22" cy="22" r="20" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" />
      <path
        d="M22 8v28M8 22h28M12.1 12.1l19.8 19.8M31.9 12.1L12.1 31.9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.45"
        strokeWidth="2.4"
      />
      <circle cx="22" cy="22" fill="var(--card)" r="4.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function renderMentionText(text: string): JSX.Element {
  const marker = "@AstroPalm";
  if (!text.includes(marker)) {
    return <>{text}</>;
  }
  const parts = text.split(marker);
  return (
    <>
      <span className="testimonial-mention">{marker}</span>
      {parts.slice(1).join(marker)}
    </>
  );
}

export function TestimonialCarousel(): JSX.Element {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });
  const [activeIndex, setActiveIndex] = useState(0);

  const syncActiveIndex = useCallback(() => {
    if (emblaApi === undefined) {
      return;
    }
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi !== undefined) {
      syncActiveIndex();
      emblaApi.on("select", syncActiveIndex);
      emblaApi.on("reInit", syncActiveIndex);
      return () => {
        emblaApi.off("select", syncActiveIndex);
        emblaApi.off("reInit", syncActiveIndex);
      };
    }
    return () => {};
  }, [emblaApi, syncActiveIndex]);

  const scrollPrev = (): void => {
    emblaApi?.scrollPrev();
  };

  const scrollNext = (): void => {
    emblaApi?.scrollNext();
  };

  const selectSlide = (index: number): void => {
    emblaApi?.scrollTo(index);
  };

  const previewCardTop = testimonials[0];
  const previewCardMiddle = testimonials[1];
  const previewCardBottom = testimonials[2];
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(testimonials.length).padStart(2, "0");

  return (
    <div className="testimonial-showcase">
      <div className="testimonial-stage">
        <div aria-label="Featured reader highlights" className="testimonial-preview-stack">
          <button
            className={`testimonial-mini-card${activeIndex === 0 ? " is-active" : ""}`}
            onClick={() => {
              selectSlide(0);
            }}
            type="button"
          >
            <p className="testimonial-mini-quote">“{previewCardTop.shortQuote}”</p>
            <div className="testimonial-mini-footer">
              <div className="testimonial-mini-author">
                <span className="testimonial-avatar is-sm">{previewCardTop.initials}</span>
                <span>
                  <strong>{previewCardTop.name}</strong>
                  <small>{previewCardTop.handle}</small>
                </span>
              </div>
              <StarRating rating={previewCardTop.rating} />
            </div>
          </button>

          <button
            className={`testimonial-mini-card${activeIndex === 1 ? " is-active" : ""}`}
            onClick={() => {
              selectSlide(1);
            }}
            type="button"
          >
            <p className="testimonial-mini-quote">{renderMentionText(previewCardMiddle.shortQuote)}</p>
            <div className="testimonial-mini-footer">
              <div className="testimonial-mini-author">
                <span className="testimonial-avatar is-sm">{previewCardMiddle.initials}</span>
                <span>
                  <strong>{previewCardMiddle.name}</strong>
                  <small>{previewCardMiddle.role}</small>
                </span>
              </div>
            </div>
          </button>

          <button
            className={`testimonial-mini-card is-inverted${activeIndex === 2 ? " is-active" : ""}`}
            onClick={() => {
              selectSlide(2);
            }}
            type="button"
          >
            <div className="testimonial-mini-author">
              <span className="testimonial-avatar is-sm is-inverted">
                {previewCardBottom.initials}
              </span>
              <span>
                <strong>{previewCardBottom.name}</strong>
                <small>{previewCardBottom.role}</small>
              </span>
            </div>
            <p className="testimonial-mini-quote">“{previewCardBottom.shortQuote}”</p>
            <span aria-hidden="true" className="testimonial-bubble-tail" />
          </button>
        </div>

        <div
          aria-label="Reader testimonials"
          aria-roledescription="carousel"
          className="testimonial-carousel-region"
          role="region"
        >
          <div className="testimonial-embla-viewport" ref={emblaRef}>
            <div className="testimonial-embla-track">
              {testimonials.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <div
                    aria-label={`${idx + 1} of ${testimonials.length}`}
                    aria-roledescription="slide"
                    className="testimonial-embla-slide"
                    key={item.id}
                    role="group"
                  >
                    <article
                      className={`testimonial-featured-card${isSelected ? " is-selected" : " is-peek"}`}
                      onClick={
                        isSelected
                          ? undefined
                          : () => {
                              selectSlide(idx);
                            }
                      }
                    >
                      {isSelected ? (
                        <div className="testimonial-card-top">
                          <AstroPalmEmblem />
                        </div>
                      ) : (
                        <div className="testimonial-peek-top">
                          <StarRating rating={item.rating} />
                          <span aria-hidden="true" className="testimonial-peek-quote-icon">
                            “
                          </span>
                        </div>
                      )}

                      <blockquote className="testimonial-featured-quote">“{item.quote}”</blockquote>

                      <div className="testimonial-featured-author">
                        <span className="testimonial-avatar">{item.initials}</span>
                        <div>
                          <strong>{item.name}</strong>
                          <small>{item.role}</small>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
          <div aria-hidden="true" className="testimonial-edge-fade" />
        </div>
      </div>

      <div className="testimonial-controls">
        <div className="testimonial-dots-group">
          <span className="testimonial-counter">
            {formattedIndex} / {formattedTotal}
          </span>
          <div aria-label="Choose a testimonial" className="testimonial-dots" role="tablist">
            {testimonials.map((item, idx) => (
              <button
                aria-label={`Show testimonial from ${item.name}`}
                aria-selected={idx === activeIndex}
                className={`testimonial-dot${idx === activeIndex ? " is-active" : ""}`}
                key={item.id}
                onClick={() => {
                  selectSlide(idx);
                }}
                role="tab"
                type="button"
              />
            ))}
          </div>
        </div>

        <div className="testimonial-nav-buttons">
          <button
            aria-label="Previous testimonial"
            className="testimonial-nav-btn"
            onClick={scrollPrev}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={17} />
          </button>
          <button
            aria-label="Next testimonial"
            className="testimonial-nav-btn"
            onClick={scrollNext}
            type="button"
          >
            <ArrowRight aria-hidden="true" size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
