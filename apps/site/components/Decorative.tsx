import { Fragment, type ReactNode } from "react";

// Emoji sequences, including skin tones, ZWJ joins and variation selectors.
const EMOJI =
  /(\p{Extended_Pictographic}(?:\p{Emoji_Modifier}|️|‍\p{Extended_Pictographic})*)/gu;

/**
 * Renders text with its emoji hidden from screen readers, so decorative
 * emoji in the copy aren't read aloud mid-sentence.
 */
export function Decorative({ text }: { text: string }): ReactNode {
  return text.split(EMOJI).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} aria-hidden="true">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
