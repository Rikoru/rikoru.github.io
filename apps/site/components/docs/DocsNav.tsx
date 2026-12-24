"use client";

import { Link } from "@portfolio/ui";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "@/content/docs";
import styles from "./Docs.module.css";

export function DocsNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className={styles.nav}>
      <ul>
        {docsNav.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                as={NextLink}
                href={href}
                tone={current ? "inherit" : "accent"}
                underline={current ? "always" : "hover"}
                aria-current={current ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
