import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/portfolioData";
import { LinkedinIcon } from "./SocialIcons";

const contactMethods = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    Icon: Phone,
  },
  {
    label: "Location",
    value: profile.location,
    Icon: MapPin,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="divider-line mb-14 sm:mb-20" />

      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-12">
        <div>
          <p className="eyebrow">05 — Contact</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-fg sm:text-4xl">
            Let&apos;s build something great together.
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            I&apos;m open to frontend opportunities and conversations about
            building thoughtful, high-quality web experiences. Reach out
            directly and I&apos;ll be happy to connect.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="btn-primary mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            <Mail size={15} />
            Get in touch
          </a>
        </div>

        <div className="surface-card rounded-2xl p-5 sm:p-7">
          <ul className="space-y-5">
            {contactMethods.map(({ label, value, href, Icon }) => (
              <li key={label} className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-0.5 block truncate text-sm font-medium text-fg transition-colors hover:text-accent"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium text-fg">
                      {value}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 border-t border-line pt-5 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <LinkedinIcon size={16} />
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}