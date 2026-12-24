import { toJsx } from "./jsx";
import { composeStory, type StoriesModule } from "./stories";
import styles from "./Docs.module.css";

interface ExampleProps {
  /** The stories module, e.g. `import * as stories from "@portfolio/ui/stories/Text"`. */
  stories: StoriesModule;
  /** The story's export name. */
  name: string;
  /** Accessible label for the preview; defaults to the story name. */
  label?: string;
}

/**
 * Renders a Storybook story on the docs page with the JSX that produces it.
 * Stories are the one source of examples, so a documented state is also a
 * screenshot-tested state.
 */
export function Example({ stories, name, label }: ExampleProps) {
  const story = composeStory(stories, name);
  const element = story.render();
  const title = label ?? name.replace(/([a-z])([A-Z])/g, "$1 $2");
  return (
    <figure className={styles.example}>
      <div
        className={styles.preview}
        role="group"
        aria-label={`Example: ${title}`}
      >
        {element}
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.visuallyHidden}>Code for {title}</span>
        {/* Focusable so keyboard users can scroll long lines. */}
        <pre className={styles.code} tabIndex={0}>
          <code>{toJsx(element)}</code>
        </pre>
      </figcaption>
    </figure>
  );
}
