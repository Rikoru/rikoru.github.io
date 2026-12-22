import "vitest";

declare module "vitest" {
  interface Matchers<T = unknown> {
    toHaveNoAxeViolations(): Promise<T>;
  }
}
