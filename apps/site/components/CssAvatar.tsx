import styles from "./CssAvatar.module.css";

/** A portrait drawn entirely with CSS, kept from an earlier version of the site. */
export function CssAvatar() {
  return (
    <div
      className={styles.faceBox}
      role="img"
      aria-label="Cartoon portrait drawn in CSS: brown hair, round glasses and a blue shirt"
    >
      <div className={styles.faceBg}>
        <div className={styles.earLeft} />
        <div className={styles.earRight} />
        <div className={styles.hair} />
        <div className={styles.head}>
          <div className={styles.hairTop} />
          <div className={styles.eyeLeft} />
          <div className={styles.eyeRight} />
          <div className={styles.mouth}>
            <div className={styles.tongue} />
          </div>
          <div className={styles.glasses}>
            <div className={styles.glassesLeft} />
            <div className={styles.glassesCentre} />
            <div className={styles.glassesRight} />
          </div>
        </div>
        <div className={styles.neck} />
        <div className={styles.shirt} />
      </div>
    </div>
  );
}
