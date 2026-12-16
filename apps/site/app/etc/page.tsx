import type { Metadata } from "next";
import { LinkList } from "@/components/LinkList";
import { Section } from "@/components/Section";
import { olderProjects } from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Etc",
  description: "Odds and ends: older personal projects.",
  alternates: { canonical: "/etc/" },
  // openGraph replaces the layout's object, so repeat the image here.
  openGraph: {
    url: "/etc/",
    title: "Etc · Mirela Taras",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export default function EtcPage() {
  return (
    <>
      <div className={styles.intro}>
        <h1>Etc</h1>
        <p>Odds and ends from earlier versions of this site.</p>
      </div>

      <Section id="older-projects" title="Older projects">
        <LinkList links={olderProjects} label="Older projects" vertical />
      </Section>
    </>
  );
}
