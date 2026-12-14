"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { navLinks, personalInfo } from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

// Section ids on the home page that the nav tracks, in page order.
const SPY_IDS = ["about", "skills", "projects", "experience", "reviews", "blog", "contact"];

function idFromHref(href: string) {
  if (href === "/blog") return "blog";
  return href.startsWith("/#") ? href.slice(2) : "";
}

// Which home section sits under the middle band of the viewport. IntersectionObserver
// only, no scroll handler; a no-op on pages without these sections.
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // Last in page order wins, so the section entering the band takes over.
        const current = [...SPY_IDS].reverse().find((id) => visible.has(id));
        setActive(current ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

// Header state that changes with scroll: the hairline once the page moves, and a
// reading-progress trace along the bottom edge. One passive listener, one rAF per frame,
// and the progress is written straight to the DOM.
function useScrollChrome() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { scrolled, pastHero, progressRef };
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onBlog = pathname.startsWith("/blog");
  const reduce = useReducedMotion();
  const spied = useActiveSection(onHome);
  const active = onBlog ? "blog" : spied;
  const { scrolled, pastHero, progressRef } = useScrollChrome();
  // The hero already has the primary action; the nav only repeats it once the hero is gone.
  const showHire = !onHome || pastHero;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onHome) return;
    event.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  // The current place, written like a path after the name: /experience, /blog
  const path = active ? `/${active}` : "";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={handleBrandClick}
          className="group flex min-w-0 items-center gap-2.5 text-[15px] font-medium text-ink"
        >
          <span aria-hidden="true" className="pad transition-colors duration-150 group-hover:bg-accent" />
          <span className="whitespace-nowrap">{personalInfo.name}</span>
          <span aria-hidden="true" className="truncate font-mono text-xs font-normal text-muted">
            {path}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          <ul className="flex items-center text-sm">
            {navLinks.map((l) => {
              const id = idFromHref(l.href);
              const isActive = id !== "" && id === active;
              return (
                <li key={l.label} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
                      className="absolute inset-0 rounded-lg border border-line bg-raised"
                    >
                      <span className="absolute inset-x-3 -bottom-px h-px bg-accent" />
                    </motion.span>
                  )}
                  <Link
                    href={l.href}
                    aria-current={isActive ? (onBlog ? "page" : "location") : undefined}
                    className={`relative flex h-9 items-center px-3 transition-colors duration-150 hover:text-ink ${
                      isActive ? "text-ink" : "text-muted"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-lg px-3 text-sm text-soft transition-colors duration-150 hover:text-ink sm:inline-flex"
          >
            <Download size={16} strokeWidth={1.5} /> CV
          </a>
          <a
            href={personalInfo.links.upwork}
            target="_blank"
            rel="noreferrer"
            aria-hidden={!showHire}
            tabIndex={showHire ? undefined : -1}
            className={`hidden h-9 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-sm font-medium text-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[opacity,transform,filter] duration-200 hover:brightness-110 active:scale-[0.98] sm:inline-flex ${
              showHire ? "opacity-100" : "pointer-events-none translate-y-1 opacity-0"
            }`}
          >
            Hire me <ArrowUpRight size={16} strokeWidth={1.75} />
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((s) => !s)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-soft transition-colors hover:text-ink lg:hidden"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Reading progress, drawn as a lit trace along the bottom hairline */}
      <span
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent/70"
        style={{ transform: "scaleX(0)" }}
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: EASE }}
            className="border-t border-line bg-bg lg:hidden"
          >
            <ol className="container grid gap-0.5 py-3 text-[15px]">
              {navLinks.map((l, i) => {
                const id = idFromHref(l.href);
                const isActive = id !== "" && id === active;
                return (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? (onBlog ? "page" : "location") : undefined}
                      className={`flex h-11 items-center gap-4 rounded-lg px-3 transition-colors hover:bg-surface hover:text-ink ${
                        isActive ? "bg-surface text-ink" : "text-soft"
                      }`}
                    >
                      <span className={`font-mono text-xs tabular-nums ${isActive ? "text-accent" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="container grid grid-cols-2 gap-2 border-t border-line py-4 sm:hidden">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-line bg-raised text-sm font-medium text-ink"
              >
                <Download size={16} strokeWidth={1.5} /> CV
              </a>
              <a
                href={personalInfo.links.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-accent text-sm font-medium text-bg"
              >
                Hire me <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
