/**
 * All site copy lives here so text edits never touch components.
 * Optional fields are left out until they're known; components skip them.
 */

import type { ExternalLink, Profile } from "./types";

export const profile: Profile = {
  name: "Mirela Taras",
  shortName: "Mirela",
  pronouns: "she/her",
  headline: "Senior Frontend Engineer, Design Systems & React",
  location: "Port Moody, BC (Pacific Time)",
  availability: "Open to senior frontend and design systems roles",
  intro:
    "Hi, I'm Mirela 🌸 I'm a senior frontend engineer focused on making web experiences accessible and delightful.",
  about: [
    "My favourite work happens where design and engineering overlap. I like deciding what a component should and shouldn't accept, and getting designers and developers to mean the same thing when they say \"secondary\". If I see the same fix land in three places, I'll usually turn it into something shared and write the docs, so nobody has to come ask me how it works.",
    "I care a lot about accessibility, kind code reviews, and making both the product and the codebase a joy to work with. 💕",
  ],
  hobbies:
    "Away from the keyboard I doodle, write, sew, do a little leathercraft, play video games, and I'm learning to knit. 🧶🎮",
  experienceSummary:
    "8+ years on the web, most recently building the component library and tooling for Cozey's internal apps. Before that, fullstack roles with a frontend lean at Unbounce, Square, Hootsuite, Amazon, and a few smaller companies.",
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
    "Defined the CVA variant recipes for selects, filters, buttons, and inputs used across the planning app, and replaced a third-party icon package with ~30 custom SVGs from Figma (Cozey)",
    "Co-wrote UI standards for internal apps and a design-to-code handoff guide, which later helped onboard a new UI designer (Cozey)",
    "Built an AI coding-agent skill that migrated ~145 files from utility classes to CSS Modules, adopted across the internal apps organization (Cozey)",
    "Designed a shared feature-flag library, presented it to ~17 engineers, and shipped the code, docs, test fake, and CI integration in five days (Cozey)",
    "Cut P95 query latency for large merchants by 20 seconds (Square)",
    "Advocated for React and helped build the proof of concept for moving core product components from Ember to React (Square)",
  ],
  work: [
    {
      title: "Cozey component variants",
      summary: "App-wide variant recipes to standardize the UI.",
      role: "Designer and builder",
      stack: ["React", "TypeScript", "CVA", "Radix UI", "Figma"],
    },
    {
      title: "Feature-flag library",
      summary: "A shared library with docs, test fake, and CI integration.",
      role: "Designed and shipped",
      stack: ["TypeScript", "Vitest", "CI"],
    },
    {
      title: "CSS Modules migration skill",
      summary:
        "An AI agent skill that could be applied to entire projects in the monorepo.",
      role: "Designer",
      stack: ["CSS Modules", "AI coding agents"],
    },
    {
      title: "Unbounce microfrontend migration",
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
    "Mirela Taras is a senior frontend engineer building React design systems, accessible components, and frontend tooling. Based in BC, Canada.",
};

/** Older personal projects, shown on the Etc page. */
export const olderProjects: ExternalLink[] = [
  {
    label: "rikoru.github.io: this site (Next.js)",
    href: "https://github.com/Rikoru/rikoru.github.io",
  },
  {
    label: "SimpleCount: tally counter (C++)",
    href: "https://github.com/Rikoru/SimpleCount",
  },
  {
    label: "Passgen: password generator (C++)",
    href: "https://github.com/Rikoru/PasswordGenerator",
  },
];
