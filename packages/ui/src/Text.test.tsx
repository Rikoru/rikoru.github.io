import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";

describe("Text", () => {
  it("renders a paragraph with default variants", () => {
    render(<Text>Hello</Text>);
    const text = screen.getByText("Hello");
    expect(text.tagName).toBe("P");
    expect(text).toHaveClass("text", "base", "regular", "toneDefault");
  });

  it("separates meaning from look: a small h2 is still a heading", () => {
    render(
      <Text as="h2" size="sm" weight="bold" tone="muted">
        Section
      </Text>,
    );
    const heading = screen.getByRole("heading", { level: 2, name: "Section" });
    expect(heading).toHaveClass("sm", "bold", "toneMuted");
  });

  it("adds tight leading to display sizes", () => {
    render(<Text size="2xl">Big</Text>);
    expect(screen.getByText("Big")).toHaveClass("xxl", "leadingTight");
  });

  it("supports mono and an explicit leading", () => {
    render(
      <Text mono leading="normal">
        code-ish
      </Text>,
    );
    expect(screen.getByText("code-ish")).toHaveClass("mono", "leadingNormal");
  });

  it("merges className, forwards ref and passes native props", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Text as="span" ref={ref} className="extra" title="Tip">
        Inline
      </Text>,
    );
    const text = screen.getByText("Inline");
    expect(text).toHaveClass("text", "extra");
    expect(text).toHaveAttribute("title", "Tip");
    expect(ref.current).toBe(text);
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Text as="h1" size="2xl" weight="bold">
          Title
        </Text>
        <Text tone="muted">Body copy</Text>
      </div>,
    );
    await expect(container).toHaveNoAxeViolations();
  });
});
