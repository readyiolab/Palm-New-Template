import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { FaqSection } from "@/components/FaqSection";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { Route as IndexRoute } from "@/routes/index";

class MockIntersectionObserver {
  public observe(): void {}
  public unobserve(): void {}
  public disconnect(): void {}
  public takeRecords(): Array<IntersectionObserverEntry> {
    return [];
  }
}

class MockResizeObserver {
  public observe(): void {}
  public unobserve(): void {}
  public disconnect(): void {}
}

beforeAll(() => {
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    value: MockIntersectionObserver,
  });
  Object.defineProperty(window, "ResizeObserver", {
    writable: true,
    value: MockResizeObserver,
  });
});

afterEach(() => {
  cleanup();
});

describe("Homepage sections", () => {
  it("renders the FAQ section with the first item expanded and toggles another item", () => {
    render(<FaqSection />);

    expect(screen.getByRole("heading", { name: "FAQ’s" })).toBeInTheDocument();

    const firstTrigger = screen.getByRole("button", {
      name: /How accurate is the Destiny Blueprint\?/iu,
    });
    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");

    const secondTrigger = screen.getByRole("button", {
      name: /Is my palm photo safe\?/iu,
    });
    expect(secondTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondTrigger);
    expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
  });

  it("renders the testimonial carousel with navigation controls and selector cards", () => {
    render(<TestimonialCarousel />);

    expect(screen.getByRole("region", { name: "Reader testimonials" })).toBeInTheDocument();
    expect(screen.getByText("01 / 05")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous testimonial" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next testimonial" })).toBeInTheDocument();
  });

  it("opens and closes the slide-in mobile navigation drawer and removes Lovable branding", () => {
    const IndexComponent = IndexRoute.options.component;
    if (IndexComponent === undefined) {
      throw new Error("Expected IndexRoute component to be defined");
    }

    const { container } = render(<IndexComponent />);

    expect(container.textContent).not.toMatch(/lovable/iu);

    const openButton = screen.getByRole("button", { name: "Open navigation" });
    fireEvent.click(openButton);

    const drawer = screen.getByRole("dialog", { name: "Mobile navigation" });
    expect(drawer).toHaveClass("is-open");

    const closeButton = screen.getByRole("button", { name: "Close navigation menu" });
    fireEvent.click(closeButton);

    expect(drawer).not.toHaveClass("is-open");
  });
});
