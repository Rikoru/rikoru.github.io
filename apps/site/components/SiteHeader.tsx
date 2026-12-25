import Link from "next/link";
import { profile } from "@/content/profile";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.home}>
        {profile.name}
      </Link>
      <nav aria-label="Main" className={styles.nav}>
        <ul>
          <li>
            <Link href="/#about">About</Link>
          </li>
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <Link href="/docs/">Docs</Link>
          </li>
          <li>
            <Link href="/etc/">Etc</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
