// All page content lives here. Replace the YOUR_* placeholders with your info.

export type Project = {
  title: string;
  description: string;
  tags: string[];
  links: {
    github?: string;
    live?: string;
  };
};

export type SiteConfig = {
  name: string;
  tagline: string;
  location: string;
  url: string;
  about: string[];
  socials: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    email?: string;
  };
  projects: Project[];
};

export const site: SiteConfig = {
  name: "Steve Wolodkin",
  // Short headline under your name. One sentence.
  tagline: "Cloud Computing Admin",
  // City or short location string.
  location: "Ann Arbor, MI",
  // URL where the site will live. Used for metadata only.
  url: "https://swolodkin.github.io",

  // About section — 2-4 short paragraphs. Each string is one paragraph.
  about: [
    "Research Cloud Computing Administrator and Developer",
    "Personal Projects",
  ],

  // Social links shown as icon row in the hero. Remove any you don't use.
  socials: {
    github: "https://github.com/swolodkin",
    twitter: "https://x.com/outfieldr",
    linkedin: "https://www.linkedin.com/in/steven-wolodkin",
    email: "steven.wolodkin@gmail.com",
  },

  // Project cards. Add/remove entries as needed.
  projects: [
    {
      title: "Project One",
      description:
        "Squid Whitelist Proxy, Block Upload, Upload allowed and bypass lists",
      tags: ["TypeScript", "Next.js"],
      links: {
        github: "https://github.com/swolodkin/squid-whitelist-proxy",
        
      },
    },
