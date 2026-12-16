/**
 * All site copy lives here so text edits never touch components.
 * Optional fields are left out until they're known; components skip them.
 */

export interface ExternalLink {
  label: string;
  href: string;
}

export interface WorkItem {
  title: string;
  summary: string;
  role?: string;
  stack: string[];
  /** Omitted for private work. */
  href?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  pronouns?: string;
  headline: string;
  location?: string;
  availability?: string;
  intro: string;
  about: string[];
  hobbies: string;
  yearsExperience: string;
  focusAreas: string[];
  stack: string[];
  highlights: string[];
  designSystems: string;
  work: WorkItem[];
  links: ExternalLink[];
  email?: string;
  resumeUrl?: string;
  siteUrl: string;
  metaDescription: string;
}

export const profile: Profile = {
  name: "Mirela Taras",
  shortName: "Mirela",
  pronouns: "she/her",
  headline: "Senior Frontend Engineer, Design Systems & React",
  location: "Port Moody, BC (Pacific Time)",
  availability: "Open to senior frontend and design systems roles",
  intro:
    "Hi, I'm Mirela 🌸 I'm a senior frontend engineer who builds the components, standards and tooling that let teams ship lovely, accessible UIs in React and TypeScript.",
  about: [
    "I've spent 8+ years building for the web at places like Square, Unbounce and Cozey. These days I'm happiest working where design and engineering meet: shaping component APIs, variant systems and the guides that help designers and developers speak the same language.",
    "At Cozey I defined app-wide CVA variant recipes for our core inputs, swapped a third-party icon package for ~30 custom SVGs from Figma, and co-wrote our UI standards along with a seven-point design-to-code handoff guide. I also built a shared feature-flag library for ~17 engineers and an AI coding-agent skill that migrated ~145 files to CSS Modules.",
    "I care a lot about accessibility, kind code reviews, and making both the product and the codebase a joy to work with 💕",
  ],
  hobbies:
    "Away from the keyboard I doodle, write, sew, do a little leathercraft, play video games, and I'm learning to knit 🧶🎮",
  yearsExperience: "8+",
  focusAreas: [
    "Component libraries and variant APIs (CVA, Radix UI)",
    "Design-system foundations and iconography",
    "Accessibility (ARIA combobox/listbox, semantic HTML, keyboard focus)",
    "Design-to-code handoff and UI standards",
    "Frontend infrastructure and developer tooling",
    "Large-scale frontend migrations",
  ],
  stack: [
    "TypeScript",
    "React",
    "JavaScript",
    "HTML",
    "CSS Modules",
    "Tailwind CSS",
    "Radix UI",
    "CVA",
    "Storybook",
    "Figma Dev Mode",
    "Next.js",
    "Redux",
    "Vitest",
    "Jest",
    "React Testing Library",
    "Node.js",
  ],
  highlights: [
    "Built an AI coding-agent skill that migrated ~145 files from utility classes to CSS Modules, adopted across the organization (Cozey)",
    "Designed a shared feature-flag library, presented it to ~17 engineers, and shipped the code, docs, test fake and CI integration in five days (Cozey)",
    "Wrote a seven-point design-to-code handoff guide, later used to onboard a new UI designer (Cozey)",
    "Cut P95 query latency for large merchants by 20 seconds (Square)",
    "Advocated for React and helped build the proof of concept for moving core product components from Ember to React (Square)",
  ],
  designSystems:
    "Defined CVA variant recipes for selects, filters, buttons and inputs used app-wide, replaced an icon package with ~30 custom Figma SVGs, and co-defined UI standards at Cozey.",
  work: [
    {
      title: "Cozey component variants",
      summary: "App-wide variant recipes and a custom icon set.",
      role: "Designer and builder",
      stack: ["React", "TypeScript", "CVA", "Radix UI", "Figma"],
    },
    {
      title: "Feature-flag library",
      summary: "A shared library with docs, test fake and CI integration.",
      role: "Designed and shipped",
      stack: ["TypeScript", "Vitest", "CI"],
    },
    {
      title: "CSS Modules migration skill",
      summary: "An AI agent skill that migrated ~145 files.",
      role: "Designer",
      stack: ["CSS Modules", "AI coding agents"],
    },
    {
      title: "Unbounce microfrontend",
      summary: "Moved Rails webviews into a React microfrontend.",
      stack: ["React", "Rails"],
    },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/rikoru" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mirela-taras" },
  ],
  siteUrl: "https://mirela.ca",
  metaDescription:
    "Mirela Taras is a senior frontend engineer building React design systems, accessible components and frontend tooling. Based in BC, Canada.",
};

/** Older personal projects, shown on the Etc page. */
export const olderProjects: ExternalLink[] = [
  {
    label: "SimpleCount: tally counter (C++)",
    href: "https://github.com/Rikoru/SimpleCount",
  },
  {
    label: "Passgen: password generator (C++)",
    href: "https://github.com/Rikoru/PasswordGenerator",
  },
  {
    label: "rikoru.github.io: this site (Next.js)",
    href: "https://github.com/Rikoru/rikoru.github.io",
  },
];
