import type { ReactNode } from "react";
import { DocsNav } from "@/components/docs/DocsNav";
import styles from "@/components/docs/Docs.module.css";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <DocsNav />
      <article className={styles.article}>{children}</article>
    </div>
  );
}
