import { profile } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>
        Made by {profile.name} ·{" "}
        <a href="https://github.com/Rikoru/rikoru.github.io">Source</a> ·{" "}
        <a href="https://opensource.org/licenses/MIT">MIT License</a>
      </p>
    </footer>
  );
}
