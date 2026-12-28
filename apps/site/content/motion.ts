// The reduced-motion policy, shown on /docs/tokens/ and in its Markdown copy.
// packages/ui/CONTRIBUTING.md has the same rules for contributors, and
// packages/ui/test/motion-policy.ts enforces them.
export const motionPolicy = [
  "Colour, opacity, underline, outline and shadow transitions are fine for everyone: they don't move anything.",
  "Anything that moves (transform, size, position, `all`, or a keyframe animation) goes inside `@media (prefers-reduced-motion: no-preference)`. With reduced motion on, the end state appears without the movement.",
  "Durations and easings always come from these tokens, never raw `ms` or `cubic-bezier()` values.",
  "Durations are never set to 0 for reduced motion, because a 0ms transition skips `transitionend`.",
];
