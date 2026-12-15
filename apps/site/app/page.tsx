import { Stack } from "@portfolio/ui";
import { Decorative } from "@/components/Decorative";
import { LinkList } from "@/components/LinkList";
import { Section } from "@/components/Section";
import { TagList } from "@/components/TagList";
import { WorkList } from "@/components/WorkList";
import { profile } from "@/content/profile";
import styles from "./page.module.css";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Senior Frontend Engineer",
  url: profile.siteUrl,
  sameAs: profile.links.map((link) => link.href),
  address: {
    "@type": "PostalAddress",
    addressRegion: "BC",
    addressCountry: "CA",
  },
};

export default function Home() {
  const meta = [
    profile.pronouns,
    profile.location,
    profile.availability,
  ].filter((item): item is string => Boolean(item));

  return (
    <>
      <script
        type="application/ld+json"
        // Static, trusted data from content/profile.ts.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className={styles.hero}>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.headline}>{profile.headline}</p>
        <p className={styles.intro}>
          <Decorative text={profile.intro} />
        </p>
        <ul className={styles.meta} aria-label="Details">
          {meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <LinkList links={profile.links} label="Profiles" />
      </div>

      <Section id="about" title="About">
        <div className={styles.prose}>
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>
              <Decorative text={paragraph} />
            </p>
          ))}
          <p>
            <Decorative text={profile.hobbies} />
          </p>
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <Stack gap={3}>
          <p>
            {profile.yearsExperience} years building for the web.{" "}
            {profile.designSystems}
          </p>
          <div>
            <h3 className={styles.subhead}>Highlights</h3>
            <ul className={styles.bullets}>
              {profile.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.subhead}>Focus areas</h3>
            <ul className={styles.bullets}>
              {profile.focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.subhead}>Stack</h3>
            <TagList items={profile.stack} label="Tech stack" />
          </div>
        </Stack>
      </Section>

      <Section id="work" title="Selected work">
        <WorkList items={profile.work} />
      </Section>
    </>
  );
}
