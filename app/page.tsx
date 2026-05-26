import { site, type Project } from "./site.config";
import {
  ExternalLinkIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  TwitterIcon,
} from "./icons";

const socialIcons = {
  github: GithubIcon,
  twitter: TwitterIcon,
  linkedin: LinkedinIcon,
  email: MailIcon,
} as const;

const socialLabels: Record<keyof typeof socialIcons, string> = {
  github: "GitHub",
  twitter: "X / Twitter",
  linkedin: "LinkedIn",
  email: "Email",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-24">
        <Hero />
        <About />
        <Projects />
        <Footer />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section className="mb-20 sm:mb-28">
      <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span>{site.location}</span>
      </div>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
        {site.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-xl">
        {site.tagline}
      </p>
      <SocialRow />
    </section>
  );
}

function SocialRow() {
  const entries = Object.entries(site.socials) as Array<
    [keyof typeof socialIcons, string]
  >;

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {entries.map(([key, href]) => {
        const Icon = socialIcons[key];
        if (!Icon) return null;
        return (
          <a
            key={key}
            href={href}
            target={key === "email" ? undefined : "_blank"}
            rel={key === "email" ? undefined : "noopener noreferrer"}
            aria-label={socialLabels[key]}
            className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900"
          >
            <Icon className="h-4 w-4" />
            <span>{socialLabels[key]}</span>
          </a>
        );
      })}
    </div>
  );
}

function About() {
  return (
    <section className="mb-20 sm:mb-28">
      <SectionHeading>About</SectionHeading>
      <div className="space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg">
        {site.about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="mb-20 sm:mb-28">
      <SectionHeading>Projects</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2">
        {site.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {project.description}
      </p>
      {project.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex items-center gap-4 text-sm font-medium">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
            Code
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            <ExternalLinkIcon className="h-4 w-4" />
            Live
          </a>
        )}
      </div>
    </article>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
      {children}
    </h2>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 pt-8 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <p>
        &copy; {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
