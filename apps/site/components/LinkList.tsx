import type { ExternalLink } from "@/content/profile";
import styles from "./LinkList.module.css";

interface LinkListProps {
  links: ExternalLink[];
  label: string;
  vertical?: boolean;
}

export function LinkList({ links, label, vertical }: LinkListProps) {
  return (
    <ul
      className={styles.list}
      aria-label={label}
      style={vertical ? { flexDirection: "column" } : undefined}
    >
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  );
}
