import type { ComponentType, ReactNode } from "react";

// Just enough of Component Story Format to render a story outside
// Storybook: meta and story args merge, and `render` wins over `component`.
// Decorators and play functions are Storybook-only and are skipped.
type Args = Record<string, unknown>;
type Render = (args: never, context: never) => ReactNode;

export interface StoryMeta {
  title?: string;
  component?: ComponentType<never>;
  args?: Args;
  render?: Render;
}

export interface StoryObject {
  name?: string;
  args?: Args;
  render?: Render;
}

export type StoriesModule = { default: StoryMeta } & Record<string, unknown>;

export function composeStory(stories: StoriesModule, name: string) {
  const meta = stories.default;
  const story = stories[name] as StoryObject | undefined;
  if (!story) throw new Error(`No story "${name}" in ${meta.title}`);

  const args = { ...meta.args, ...story.args };
  const render = (story.render ?? meta.render) as
    ((args: Args, context: object) => ReactNode) | undefined;
  const Component = meta.component as ComponentType<Args> | undefined;

  return {
    args,
    render(): ReactNode {
      if (render) return render(args, { args });
      if (!Component) throw new Error(`${meta.title} has no component`);
      return <Component {...args} />;
    },
  };
}
