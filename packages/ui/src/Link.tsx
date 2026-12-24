import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType, ReactNode } from "react";
import styles from "./Link.module.css";
import { cx } from "./utils/cx";
import type { PolymorphicProps } from "./utils/polymorphic";

export const linkVariants = cva(styles.link, {
  variants: {
    tone: {
      accent: styles.toneAccent,
      inherit: styles.toneInherit,
      muted: styles.toneMuted,
    },
    underline: { always: undefined, hover: styles.underlineHover },
  },
  defaultVariants: { tone: "accent", underline: "always" },
});

export type LinkVariants = VariantProps<typeof linkVariants>;

export type LinkProps<E extends ElementType = "a"> = PolymorphicProps<
  E,
  LinkVariants & {
    /**
     * Opens in a new tab with `rel="noopener noreferrer"`, shows a small
     * arrow, and tells screen reader users it opens a new tab.
     */
    external?: boolean;
    children: ReactNode;
  }
>;

/**
 * Text link. Renders an `<a>` by default; pass a router link as `as` for
 * client-side navigation.
 *
 * @example
 * <Link as={NextLink} href="/etc/">Etc</Link>
 * <Link href="https://github.com/rikoru" external>GitHub</Link>
 */
export function Link<E extends ElementType = "a">({
  as,
  tone,
  underline,
  external = false,
  className,
  children,
  ...rest
}: LinkProps<E>) {
  const Component: ElementType = as ?? "a";
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Component
      className={cx(linkVariants({ tone, underline }), className)}
      {...externalProps}
      {...rest}
    >
      {children}
      {external && (
        <>
          <span className={styles.icon} aria-hidden="true">
            ↗
          </span>
          <span className={styles.visuallyHidden}> (opens in a new tab)</span>
        </>
      )}
    </Component>
  );
}
