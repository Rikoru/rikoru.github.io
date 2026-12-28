import { color, motionUsage, scales, vars } from "@portfolio/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Stack, Text } from "../src";

const meta = {
  title: "Foundations/Tokens",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const swatch: CSSProperties = {
  width: "3rem",
  height: "3rem",
  borderRadius: "var(--radius-2)",
  border: "1px solid var(--color-border)",
};

/** Swatches use the live CSS variables, so the theme toolbar switches them. */
export const Colors: Story = {
  render: () => (
    <Stack as="ul" gap={3} style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {(Object.keys(color.light) as (keyof typeof color.light)[]).map(
        (name) => (
          <Stack as="li" key={name} direction="row" gap={3} align="center">
            <div style={{ ...swatch, background: vars.color[name] }} />
            <Stack gap={1}>
              <Text weight="semibold">{name}</Text>
              <Text size="sm" tone="muted" mono>
                light {color.light[name]} · dark {color.dark[name]}
              </Text>
            </Stack>
          </Stack>
        ),
      )}
    </Stack>
  ),
};

export const Spacing: Story = {
  render: () => (
    <Stack gap={2}>
      {Object.entries(scales.space).map(([step, value]) => (
        <Stack key={step} direction="row" gap={3} align="center">
          <Text size="sm" mono style={{ width: "6rem" }}>
            space-{step}
          </Text>
          <div
            style={{
              width: value,
              height: "1rem",
              background: "var(--color-accent)",
              borderRadius: "var(--radius-1)",
            }}
          />
          <Text size="sm" tone="muted" mono>
            {value}
          </Text>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Typography: Story = {
  render: () => (
    <Stack gap={3}>
      {Object.entries(scales.text).map(([step, value]) => (
        <Stack key={step} direction="row" gap={3} align="center">
          <Text size="sm" mono style={{ width: "6rem" }}>
            text-{step}
          </Text>
          <span style={{ fontSize: value }}>The quick brown fox</span>
          <Text size="sm" tone="muted" mono>
            {value}
          </Text>
        </Stack>
      ))}
    </Stack>
  ),
};

export const RadiusAndShadow: Story = {
  render: () => (
    <Stack direction="row" gap={4} wrap>
      {Object.keys(scales.radius).map((step) => (
        <Stack key={`r${step}`} gap={1} align="center">
          <div
            style={{
              ...swatch,
              background: "var(--color-surface)",
              borderRadius: `var(--radius-${step})`,
            }}
          />
          <Text size="sm" mono>
            radius-{step}
          </Text>
        </Stack>
      ))}
      {Object.keys(scales.shadow).map((step) => (
        <Stack key={`s${step}`} gap={1} align="center">
          <div
            style={{
              ...swatch,
              border: "none",
              background: "var(--color-surface)",
              boxShadow: `var(--shadow-${step})`,
            }}
          />
          <Text size="sm" mono>
            shadow-{step}
          </Text>
        </Stack>
      ))}
    </Stack>
  ),
};

/** Motion tokens and what each is for. Motion itself follows the
 * reduced-motion policy in CONTRIBUTING.md. */
export const Motion: Story = {
  render: () => (
    <Stack gap={4}>
      {(["duration", "easing"] as const).map((group) => (
        <Stack key={group} gap={2}>
          <Text as="h2" size="lg" weight="semibold">
            {group}
          </Text>
          {Object.entries(scales[group]).map(([step, value]) => (
            <Stack key={step} direction="row" gap={3} align="center">
              <Text size="sm" mono style={{ width: "9rem" }}>
                {group}-{step}
              </Text>
              <Text size="sm" mono tone="muted" style={{ width: "14rem" }}>
                {value}
              </Text>
              <Text size="sm">
                {(motionUsage[group] as Record<string, string>)[step]}
              </Text>
            </Stack>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};
