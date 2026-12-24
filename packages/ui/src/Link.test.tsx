import { render, screen } from "@testing-library/react";
import { createRef, type ComponentPropsWithRef } from "react";
import { describe, expect, it } from "vitest";
import { Link } from "./Link";

// Stands in for next/link: a component that renders an anchor.
function RouterLink(props: ComponentPropsWithRef<"a">) {
  return <a data-router="true" {...props} />;
}

describe("Link", () => {
  it("renders an anchor with default variants", () => {
    render(<Link href="/about/">About</Link>);
    const link = screen.getByRole("link", { name: "About" });
    expect(link).toHaveAttribute("href", "/about/");
    expect(link).toHaveClass("link", "toneAccent");
    expect(link).not.toHaveAttribute("target");
  });

  it("applies tone and underline variants", () => {
    render(
      <Link href="/" tone="muted" underline="hover">
        Home
      </Link>,
    );
    expect(screen.getByRole("link", { name: "Home" })).toHaveClass(
      "toneMuted",
      "underlineHover",
    );
  });

  it("opens external links in a new tab and says so to screen readers", () => {
    render(
      <Link href="https://github.com/rikoru" external>
        GitHub
      </Link>,
    );
    const link = screen.getByRole("link", {
      name: "GitHub (opens in a new tab)",
    });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link.querySelector('[aria-hidden="true"]')).toHaveTextContent("↗");
  });

  it("lets an explicit rel override the external default", () => {
    render(
      <Link href="https://example.com" external rel="me noopener">
        Profile
      </Link>,
    );
    expect(screen.getByRole("link", { name: /Profile/ })).toHaveAttribute(
      "rel",
      "me noopener",
    );
  });

  it("renders through a router link with `as`", () => {
    render(
      <Link as={RouterLink} href="/etc/">
        Etc
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Etc" });
    expect(link).toHaveAttribute("data-router", "true");
    expect(link).toHaveClass("link");
  });

  it("merges className and forwards ref", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link href="/" ref={ref} className="extra">
        Ref
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Ref" });
    expect(link).toHaveClass("link", "extra");
    expect(ref.current).toBe(link);
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <p>
        Read <Link href="/about/">about me</Link> or visit{" "}
        <Link href="https://github.com/rikoru" external>
          GitHub
        </Link>
        .
      </p>,
    );
    await expect(container).toHaveNoAxeViolations();
  });
});
