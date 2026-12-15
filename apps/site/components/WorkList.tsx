import type { WorkItem } from "@/content/profile";
import { TagList } from "./TagList";
import styles from "./WorkList.module.css";

export function WorkList({ items }: { items: WorkItem[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.title} className={styles.item}>
          <h3 className={styles.title}>
            {item.href ? <a href={item.href}>{item.title}</a> : item.title}
          </h3>
          <p className={styles.summary}>{item.summary}</p>
          {item.role && <p className={styles.role}>Role: {item.role}</p>}
          <TagList items={item.stack} label={`${item.title} stack`} />
        </li>
      ))}
    </ul>
  );
}
