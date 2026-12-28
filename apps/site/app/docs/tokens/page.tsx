import { color, motionUsage, scales, type ColorTheme } from "@portfolio/tokens";
import { Stack, Text } from "@portfolio/ui";
import type { Metadata } from "next";
import styles from "@/components/docs/Docs.module.css";
import { motionPolicy } from "@/content/motion";

export const metadata: Metadata = {
  title: "Tokens",
  description:
    "Design tokens for @portfolio/ui: colour themes, spacing, type, radius, shadow and motion, as CSS custom properties.",
  alternates: {
    canonical: "/docs/tokens/",
    types: { "text/markdown": "/docs/tokens/index.md" },
  },
};

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const cssVar = (group: string, key: string) =>
  key ? `--${group}-${kebab(key)}` : `--${group}`;

function Swatch({ value }: { value: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: "1.25rem",
        height: "1.25rem",
        marginRight: "var(--space-2)",
        verticalAlign: "middle",
        borderRadius: "var(--radius-1)",
        border: "1px solid var(--color-border)",
        background: value,
      }}
    />
  );
}

// `code` spans in plain strings: "use `all`" → use <code>all</code>.
function withCode(text: string) {
  return text.split(/`([^`]+)`/).map((part, i) =>
    i % 2 ? (
      <code key={i} className={styles.inlineCode}>
        {part}
      </code>
    ) : (
      part
    ),
  );
}

function ScaleTable({
  group,
  values,
}: {
  group: keyof typeof scales;
  values: Record<string, string>;
}) {
  const usage = (motionUsage as Record<string, Record<string, string>>)[group];
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.visuallyHidden}>{group} tokens</caption>
        <thead>
          <tr>
            <th scope="col">Variable</th>
            <th scope="col">Value</th>
            {usage && <th scope="col">Use it for</th>}
          </tr>
        </thead>
        <tbody>
          {Object.entries(values).map(([key, value]) => (
            <tr key={key}>
              <th scope="row">
                <code>{cssVar(group, key)}</code>
              </th>
              <td>
                <code>{value}</code>
              </td>
              {usage && <td>{usage[key]}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const scaleSections: {
  group: keyof typeof scales;
  title: string;
  note: string;
}[] = [
  {
    group: "space",
    title: "Spacing",
    note: "Gaps and padding. Stack's gap prop maps to these steps.",
  },
  {
    group: "text",
    title: "Type size",
    note: "Text's size prop maps to these steps.",
  },
  { group: "leading", title: "Line height", note: "" },
  {
    group: "font",
    title: "Font family",
    note: "System fonts, so nothing downloads.",
  },
  { group: "radius", title: "Radius", note: "" },
  { group: "shadow", title: "Shadow", note: "" },
  { group: "duration", title: "Duration", note: "" },
  { group: "easing", title: "Easing", note: "" },
];

export default function TokensPage() {
  const names = Object.keys(color.light) as (keyof ColorTheme)[];
  return (
    <Stack gap={4}>
      <Text as="h1" size="2xl" weight="bold">
        Tokens
      </Text>
      <Text>
        Tokens are typed in{" "}
        <code className={styles.inlineCode}>packages/tokens/src/tokens.ts</code>{" "}
        and generated into CSS custom properties. Components only use these
        variables, never raw values. Colours switch with the reader&apos;s
        system theme, and <code className={styles.inlineCode}>data-theme</code>{" "}
        forces one.
      </Text>

      <Text as="h2" size="xl" weight="bold">
        Colour
      </Text>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption className={styles.visuallyHidden}>Colour tokens</caption>
          <thead>
            <tr>
              <th scope="col">Variable</th>
              <th scope="col">Light</th>
              <th scope="col">Dark</th>
            </tr>
          </thead>
          <tbody>
            {names.map((name) => (
              <tr key={name}>
                <th scope="row">
                  <code>{cssVar("color", name)}</code>
                </th>
                <td>
                  <Swatch value={color.light[name]} />
                  <code>{color.light[name]}</code>
                </td>
                <td>
                  <Swatch value={color.dark[name]} />
                  <code>{color.dark[name]}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {scaleSections.map(({ group, title, note }) => (
        <Stack key={group} gap={2}>
          <Text as="h2" size="xl" weight="bold">
            {title}
          </Text>
          {note && <Text tone="muted">{note}</Text>}
          <ScaleTable
            group={group}
            values={scales[group] as Record<string, string>}
          />
        </Stack>
      ))}

      <Text as="h2" size="xl" weight="bold">
        Reduced motion
      </Text>
      <Stack as="ul" gap={2} style={{ margin: 0 }}>
        {motionPolicy.map((rule) => (
          <Text as="li" key={rule}>
            {withCode(rule)}
          </Text>
        ))}
      </Stack>
    </Stack>
  );
}
