import { Link, Text } from "@portfolio/ui";
import type { MDXComponents } from "mdx/types";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import styles from "@/components/docs/Docs.module.css";

// Markdown in docs pages renders with the design system's own components.
const components: MDXComponents = {
  h1: (props) => <Text as="h1" size="2xl" weight="bold" {...props} />,
  h2: (props) => <Text as="h2" size="xl" weight="bold" {...props} />,
  h3: (props) => <Text as="h3" size="lg" weight="semibold" {...props} />,
  p: (props) => <Text {...props} />,
  a: ({ href = "", children, ...props }: ComponentProps<"a">) =>
    // Storybook and plain files (llms.txt) aren't Next routes, so they
    // need a full page load.
    href.startsWith("/") &&
    !href.startsWith("/storybook") &&
    !/\.\w+$/.test(href) ? (
      <Link as={NextLink} href={href} {...props}>
        {children}
      </Link>
    ) : (
      <Link href={href} external={href.startsWith("http")} {...props}>
        {children}
      </Link>
    ),
  code: (props) => <code className={styles.inlineCode} {...props} />,
  pre: (props) => <pre className={styles.pre} tabIndex={0} {...props} />,
  table: (props) => (
    <div className={styles.tableWrap}>
      <table className={styles.table} {...props} />
    </div>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
