import { Stack } from "@portfolio/ui";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Stack gap={2}>
        <h1>Mirela</h1>
        <p className={styles.muted}>
          New site under construction. Content and the design system docs land
          in the next phases.
        </p>
      </Stack>
    </main>
  );
}
