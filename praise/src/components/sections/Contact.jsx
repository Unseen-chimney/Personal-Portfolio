import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineDocumentText, HiOutlineMail } from "react-icons/hi";
import Section from "./Section";
import { contact, profile } from "../../data/content";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: HiOutlineMail, external: false },
  { label: "LinkedIn", value: "linkedin.com/in/praiseayoola", href: profile.linkedin, Icon: FaLinkedin, external: true },
  { label: "GitHub", value: "github.com/Unseen-chimney", href: profile.github, Icon: FaGithub, external: true },
  { label: "Resume", value: "Download PDF", href: profile.resume, Icon: HiOutlineDocumentText, external: true },
];

export default function Contact() {
  return (
    <Section id="contact" index="05." title={contact.heading}>
      <p className="reveal max-w-2xl text-lg text-slate-300">{contact.text}</p>
      <ul className="reveal mt-8 grid gap-4 sm:grid-cols-2">
        {links.map((link) => {
          const { label, value, href, external } = link;
          const Icon = link.Icon;
          return (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
            >
              <Icon size={22} aria-hidden="true" className="shrink-0 text-accent" />
              <span>
                <span className="block text-sm font-medium text-white">{label}</span>
                <span className="block break-all font-mono text-xs text-slate-400">{value}</span>
              </span>
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
          );
        })}
      </ul>
    </Section>
  );
}
