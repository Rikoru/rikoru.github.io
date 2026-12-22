import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stack } from "./Stack";

describe("Stack", () => {
  it("renders its children in a div by default", () => {
    render(
      <Stack>
        <p>One</p>
        <p>Two</p>
      </Stack>,
    );
    const stack = screen.getByText("One").parentElement;
    expect(stack?.tagName).toBe("DIV");
    expect(stack).toHaveClass("stack");
    expect(screen.getByText("Two")).toBeInTheDocument();
  });

  it("renders as another element via `as`", () => {
    render(
      <Stack as="ul">
        <li>Item</li>
      </Stack>,
    );
    expect(screen.getByRole("list")).toContainElement(
      screen.getByRole("listitem"),
    );
  });

  it("maps `gap` to a space token", () => {
    render(
      <Stack gap={4}>
        <p>Spaced</p>
      </Stack>,
    );
    const stack = screen.getByText("Spaced").parentElement as HTMLElement;
    expect(stack.style.getPropertyValue("--stack-gap")).toBe("var(--space-4)");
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
