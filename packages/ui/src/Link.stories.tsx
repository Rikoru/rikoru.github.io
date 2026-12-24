import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { Link } from "./Link";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Components/Link",
  component: Link,
  args: { href: "#", children: "Read the case study" },
  argTypes: {
    tone: { control: "inline-radio", options: ["accent", "inherit", "muted"] },
    underline: { control: "inline-radio", options: ["always", "hover"] },
    external: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: (args) => (
    <Stack gap={2}>
      {(["accent", "inherit", "muted"] as const).map((tone) => (
        <Text key={tone}>
          {tone}: <Link {...args} tone={tone} />
        </Text>
      ))}
    </Stack>
  ),
};

export const UnderlineOnHover: Story = { args: { underline: "hover" } };

/** Opens a new tab, shows ↗, and says so to screen reader users. */
export const External: Story = {
  args: {
    href: "https://github.com/rikoru",
    external: true,
    children: "GitHub",
  },
};

export const InText: Story = {
  render: (args) => (
    <Text style={{ maxWidth: "32rem" }}>
      I build design systems that teams adopt. <Link {...args} /> to see how the
      token pipeline keeps code and docs in sync.
    </Text>
  ),
};

/** Keyboard focus shows the focus ring from the `focus` token. */
export const Focused: Story = {
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link")).toHaveFocus();
  },
};
