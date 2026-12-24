import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Components/Text",
  component: Text,
  args: { children: "Design systems are for people." },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "base", "lg", "xl", "2xl"],
    },
    weight: {
      control: "inline-radio",
      options: ["regular", "medium", "semibold", "bold"],
    },
    tone: { control: "inline-radio", options: ["default", "muted", "accent"] },
    leading: { control: "inline-radio", options: ["tight", "normal"] },
    mono: { control: "boolean" },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap={2}>
      {(["sm", "base", "lg", "xl", "2xl"] as const).map((size) => (
        <Text key={size} {...args} size={size}>
          {size}: {args.children}
        </Text>
      ))}
    </Stack>
  ),
};

export const Weights: Story = {
  render: (args) => (
    <Stack gap={2}>
      {(["regular", "medium", "semibold", "bold"] as const).map((weight) => (
        <Text key={weight} {...args} weight={weight}>
          {weight}: {args.children}
        </Text>
      ))}
    </Stack>
  ),
};

export const Tones: Story = {
  render: (args) => (
    <Stack gap={2}>
      {(["default", "muted", "accent"] as const).map((tone) => (
        <Text key={tone} {...args} tone={tone}>
          {tone}: {args.children}
        </Text>
      ))}
    </Stack>
  ),
};

export const Leading: Story = {
  render: (args) => (
    <Stack direction="row" gap={5} align="start">
      {(["tight", "normal"] as const).map((leading) => (
        <Text
          key={leading}
          {...args}
          leading={leading}
          style={{ maxWidth: "16rem" }}
        >
          {leading}: Tokens, components and docs, kept in sync so teams can ship
          without asking.
        </Text>
      ))}
    </Stack>
  ),
};

export const Mono: Story = {
  args: { mono: true, children: "pnpm --filter @portfolio/ui storybook" },
};

/** The element carries meaning; the variants carry the look. */
export const SemanticHeading: Story = {
  args: { as: "h2", size: "xl", weight: "bold", children: "Selected work" },
};
