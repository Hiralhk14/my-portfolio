import { Mail, Phone } from "lucide-react";
import { LinkedinIcon } from "./SocialIcons";
import { profile } from "../data/portfolioData";

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft font-display text-xs font-extrabold text-accent">
                {profile.initials}
              </span>
              <span className="font-display text-sm font-bold text-fg">
                {profile.name}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-subtle">
              {profile.role} specializing in React.js, Next.js, TypeScript,
              Tailwind CSS, and performance-focused web applications.
            </p>
          </div>

          {/* Sitemap */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-xs text-muted">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                <Mail size={15} />
              </a>
              {/* <a
                href={profile.phoneHref}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                <Phone size={15} />
              </a> */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                <LinkedinIcon size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-line pt-6 text-center sm:text-left text-xs text-subtle">
          <p>© 2026 · Developed by {profile.name}</p>
          {/* <p>{profile.location} · Built with Next.js &amp; Tailwind CSS</p> */}
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
