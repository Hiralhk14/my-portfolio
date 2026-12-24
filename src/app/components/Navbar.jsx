"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { profile } from "../data/portfolioData";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sticky border & subtle backdrop on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for active nav highlight (works reliably for both short and tall sections)
  useEffect(() => {
    function updateActiveSection() {
      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      if (!sections.length) return;

      // At very bottom of page, highlight Contact
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActive(navItems[navItems.length - 1].id);
        return;
      }

      const scrollLine = 160;
      let current = sections[0].id;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= scrollLine) {
          current = sec.id;
        }
      }

      setActive(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Lock scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function toggleTheme() {
    const html = document.documentElement;
    const nextDark = !html.classList.contains("dark");
    html.classList.toggle("dark", nextDark);
    html.dataset.theme = nextDark ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-16 md:h-[70px] transition-colors duration-300 ${
          scrolled
            ? "border-b border-line bg-base/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => {
              setActive("home");
              setMenuOpen(false);
            }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft font-display text-xs font-extrabold tracking-tight text-accent transition-transform group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-fg whitespace-nowrap">
              {profile.name}
            </span>
          </a>

          {/* Center Glass Pill Navigation (Desktop) */}
          <ul className="glass-pill hidden md:flex items-center gap-0.5 rounded-full p-1 shadow-sm">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActive(item.id)}
                    className={`relative z-10 block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-accent/25 bg-accent-soft"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark and light theme"
              title="Switch theme (Dark / Light)"
              className="theme-toggle-btn relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              {/* Sun shown in Dark mode */}
              <Sun
                size={16}
                className="absolute transition-all duration-300 opacity-0 scale-50 -rotate-90 dark:opacity-100 dark:scale-100 dark:rotate-0"
              />
              {/* Moon shown in White/Light mode */}
              <Moon
                size={16}
                className="absolute transition-all duration-300 opacity-100 scale-100 rotate-0 dark:opacity-0 dark:scale-50 dark:rotate-90"
              />
            </button>

            <a
              href={profile.resumeUrl}
              download="HiralK_Resume.pdf"
              aria-label="Download Resume"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-xs font-semibold text-base transition-opacity hover:opacity-85 whitespace-nowrap"
            >
              <Download size={14} />
              <span>
                Resume
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg cursor-pointer"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 overflow-y-auto bg-base/98 backdrop-blur-lg md:hidden"
          >
            <nav className="flex flex-col gap-2.5 px-5 pt-6 pb-10">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.035 }}
                  onClick={() => {
                    setActive(item.id);
                    setMenuOpen(false);
                  }}
                  className={`flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-3 font-display text-base font-semibold transition-colors ${
                    active === item.id
                      ? "border-accent/40 bg-accent-soft text-accent"
                      : "border-line bg-surface/80 text-fg"
                  }`}
                >
                  {item.label}
                  <span className="font-mono text-xs text-subtle">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}

              <a
                href={profile.resumeUrl}
                download="HiralK_Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                <Download size={15} />
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
