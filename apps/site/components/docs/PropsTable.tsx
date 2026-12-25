import docgen from "@portfolio/ui/docgen.json";
import styles from "./Docs.module.css";

// Docgen descriptions are JSDoc text: show `backticks` as code.
function withCode(text: string) {
  return text
    .split(/`([^`]+)`/)
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

type ComponentName = keyof typeof docgen;

/** Props table generated from the component's TypeScript types. */
export function PropsTable({ of }: { of: ComponentName }) {
  const { props } = docgen[of];
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.visuallyHidden}>{of} props</caption>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name}>
              <th scope="row">
                <code>{prop.name}</code>
                {prop.required && (
                  <span className={styles.required}> (required)</span>
                )}
              </th>
              <td>
                <code>{prop.type}</code>
              </td>
              <td>
                {prop.defaultValue ? <code>{prop.defaultValue}</code> : "–"}
              </td>
              <td>{withCode(prop.description)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
