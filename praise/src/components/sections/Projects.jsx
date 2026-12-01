import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import Section from "./Section";
import { projects } from "../../data/content";

function ProjectImage({ project }) {
  const { image, placeholder } = project;
  if (image) {
    const fit = image.fit === "contain" ? "object-contain bg-white p-3" : "object-cover object-top";
    return (
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${fit}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={placeholder.label}
      className="flex h-full w-full flex-col justify-center gap-2.5 bg-[#0d0d14] px-6 font-mono text-xs text-slate-300 sm:text-sm"
    >
      {placeholder.lines.map((line) => (
        <p key={line.path} className="break-words">
          <span className="inline-block w-12 text-accent">{line.method}</span>
          {line.path}
          <span className="text-slate-400"> // {line.note}</span>
        </p>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="reveal flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-300 hover:border-accent/50 focus-within:border-accent/50 motion-safe:hover:-translate-y-1">
      <div className="aspect-[16/10] overflow-hidden border-b border-border">
        <ProjectImage project={project} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          {project.badge && (
            <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              {project.badge}
            </span>
          )}
        </div>

        <p className="mt-2 leading-relaxed text-slate-300">{project.description}</p>

        <ul aria-label={`${project.title} tech stack`} className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-sm text-slate-200 transition-colors hover:text-accent"
            >
              {link.label === "Live demo" ? (
                <HiOutlineExternalLink aria-hidden="true" />
              ) : (
                <FaGithub aria-hidden="true" />
              )}
              {link.label}
              <span className="sr-only">
                {" "}
                for {project.title} (opens in a new tab)
              </span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" index="03." title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
