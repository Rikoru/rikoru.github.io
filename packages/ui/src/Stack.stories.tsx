import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Stack } from "./Stack";
import { Text } from "./Text";

const box: CSSProperties = {
  padding: "var(--space-2) var(--space-3)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-1)",
  background: "var(--color-surface)",
};

const items = ["Tokens", "Components", "Docs"];
const Items = ({ sizes = false }: { sizes?: boolean }) =>
  items.map((item, i) => (
    <div
      key={item}
      style={{ ...box, ...(sizes && { paddingBlock: `${(i + 1) * 0.5}rem` }) }}
    >
      {item}
    </div>
  ));

const meta = {
  title: "Components/Stack",
  component: Stack,
  args: { children: <Items /> },
  argTypes: {
    direction: { control: "inline-radio", options: ["column", "row"] },
    gap: { control: "inline-radio", options: [1, 2, 3, 4, 5, 6] },
    align: {
      control: "inline-radio",
      options: [undefined, "start", "center", "end", "stretch"],
    },
    wrap: { control: "boolean" },
    children: { control: false },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Column: Story = {};

export const Row: Story = { args: { direction: "row" } };

export const Gaps: Story = {
  render: (args) => (
    <Stack gap={5}>
      {([1, 2, 3, 4, 5, 6] as const).map((gap) => (
        <Stack key={gap} gap={1}>
          <Text size="sm" tone="muted" mono>
            gap={gap}
          </Text>
          <Stack {...args} direction="row" gap={gap}>
            <Items />
          </Stack>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Alignments: Story = {
  render: (args) => (
    <Stack gap={5}>
      {(["start", "center", "end", "stretch"] as const).map((align) => (
        <Stack key={align} gap={1}>
          <Text size="sm" tone="muted" mono>
            align=&quot;{align}&quot;
          </Text>
          <Stack {...args} direction="row" align={align}>
            <Items sizes />
          </Stack>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Wrap: Story = {
  args: {
    direction: "row",
    gap: 2,
    wrap: true,
    style: { maxWidth: "14rem" },
    children: (
      <>
        <Items />
        <Items />
      </>
    ),
  },
};

/** A list keeps its semantics; Stack only adds layout. */
export const AsList: Story = {
  args: {
    as: "ul",
    direction: "row",
    gap: 2,
    style: { listStyle: "none", padding: 0, margin: 0 },
    children: items.map((item) => (
      <li key={item} style={box}>
        {item}
      </li>
    )),
  },
};
