import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Stack } from "./Stack";

describe("Stack", () => {
  it("renders a column div with the default gap", () => {
    render(
      <Stack data-testid="stack">
        <p>One</p>
      </Stack>,
    );
    const stack = screen.getByTestId("stack");
    expect(stack.tagName).toBe("DIV");
    expect(stack).toHaveClass("stack", "column", "gap3");
  });

  it("applies direction, gap, align and wrap variants", () => {
    render(
      <Stack data-testid="stack" direction="row" gap={1} align="center" wrap>
        <span>A</span>
      </Stack>,
    );
    const stack = screen.getByTestId("stack");
    expect(stack).toHaveClass("row", "gap1", "alignCenter", "wrap");
    expect(stack).not.toHaveClass("column", "gap3");
  });

  it("renders as another element and keeps its native props", () => {
    render(
      <Stack as="ul" aria-label="Fruit">
        <li>Apple</li>
      </Stack>,
    );
    const list = screen.getByRole("list", { name: "Fruit" });
    expect(list).toContainElement(screen.getByRole("listitem"));
  });

  it("merges className and forwards ref", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Stack as="section" ref={ref} className="extra" aria-label="Region">
        <p>Inside</p>
      </Stack>,
    );
    const region = screen.getByRole("region", { name: "Region" });
    expect(region).toHaveClass("stack", "extra");
    expect(ref.current).toBe(region);
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Stack as="ul">
        <li>Accessible</li>
      </Stack>,
    );
    await expect(container).toHaveNoAxeViolations();
  });
});
