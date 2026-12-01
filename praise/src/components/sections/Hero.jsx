import { FaGithub } from "react-icons/fa";
import { hero, profile } from "../../data/content";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 lg:pt-36 lg:pb-24"
    >
      <p className="reveal font-mono text-sm text-accent">{hero.eyebrow}</p>
      <h1
        id="hero-title"
        className="reveal mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
      >
        {profile.name}
      </h1>
      <p className="reveal mt-6 max-w-3xl text-xl leading-snug text-slate-200 sm:text-2xl">
        {hero.headline}
      </p>
      <p className="reveal mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
        {hero.sub}
      </p>

      <div className="reveal mt-10 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-cyan-300"
        >
          View projects
        </a>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-accent/60 hover:text-accent"
        >
          Download resume
          <span className="sr-only"> (PDF, opens in a new tab)</span>
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-accent/60 hover:text-accent"
        >
          <FaGithub aria-hidden="true" />
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
