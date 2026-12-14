import Image from "next/image";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { UpworkIcon } from "./brand-icons";
import { ProbeField } from "./probe-field";
import { Reveal } from "./reveal";
import { SignalTrace } from "./signal-trace";
import { personalInfo } from "@/lib/portfolio-data";

const socialLink =
  "inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface/60 px-3 text-soft transition-colors duration-150 hover:border-[#2f3442] hover:text-ink";

function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
      <a href={personalInfo.links.upwork} target="_blank" rel="noreferrer" className={socialLink}>
        <UpworkIcon size={16} />
        <span className="font-mono text-xs">Top Rated · 100% JSS</span>
      </a>
      <a
        href={personalInfo.links.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className={`${socialLink} w-10 justify-center px-0`}
      >
        <Github size={16} strokeWidth={1.5} />
      </a>
      <a
        href={personalInfo.links.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={`${socialLink} w-10 justify-center px-0`}
      >
        <Linkedin size={16} strokeWidth={1.5} />
      </a>
    </div>
  );
}

// Phones and tablets get a centered first screen: circle portrait, name, one line and the
// two actions. The longer brief sits just below the fold and fades in on a slight scroll.
// From lg up it is the split layout with the brief inline.
export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <ProbeField />

      <div className="container relative pb-16 pt-6 md:pb-20 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="order-2 flex min-h-[calc(100svh-4rem-1.5rem)] flex-col items-center justify-center text-center lg:order-1 lg:min-h-0 lg:items-start lg:text-left">
            {/* Portrait for phones and tablets: a circle in a thin ring, with an amber pad for availability */}
            <div style={{ animationDelay: "0ms" }} className="rise relative mb-8 lg:hidden">
              <div className="rounded-full border border-line p-1.5">
                <div className="h-36 w-36 overflow-hidden rounded-full bg-surface sm:h-44 sm:w-44">
                  <Image
                    src="/images/profile.jpg"
                    alt={`${personalInfo.name}, standing by the sea`}
                    width={352}
                    height={352}
                    priority
                    sizes="176px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <span aria-hidden="true" className="pad absolute bottom-3 right-3 h-3 w-3 bg-accent" />
            </div>

            <p style={{ animationDelay: "50ms" }} className="rise font-mono text-xs text-muted">
              {personalInfo.location} · {personalInfo.availability}
            </p>

            <h1
              style={{ animationDelay: "100ms" }}
              className="rise mt-4 text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-7xl"
            >
              {personalInfo.name}
            </h1>

            <p
              style={{ animationDelay: "150ms" }}
              className="rise mt-5 max-w-md text-lg leading-7 text-soft md:max-w-xl md:text-xl md:leading-8"
            >
              {personalInfo.headline}
            </p>

            <p style={{ animationDelay: "200ms" }} className="rise mt-4 hidden max-w-xl text-[15px] leading-6 text-muted lg:block">
              {personalInfo.summary}
            </p>

            <div
              style={{ animationDelay: "250ms" }}
              className="rise mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start"
            >
              <a
                href={personalInfo.links.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-medium text-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[filter,transform] duration-150 ease-out hover:brightness-110 active:scale-[0.98]"
              >
                Hire me on Upwork <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-line bg-raised px-5 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:border-[#2f3442] hover:bg-[#20242f] active:scale-[0.98]"
              >
                <Download size={16} strokeWidth={1.75} /> Download CV
              </a>
            </div>

            <div style={{ animationDelay: "300ms" }} className="rise mt-6">
              <SocialLinks />
            </div>
          </div>

          {/* Portrait from lg up */}
          <div style={{ animationDelay: "100ms" }} className="rise order-1 hidden lg:order-2 lg:block lg:justify-self-end">
            <div className="relative w-[320px] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src="/images/profile.jpg"
                alt={`${personalInfo.name}, standing by the sea`}
                width={640}
                height={640}
                priority
                sizes="320px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* The brief, below the fold on phones and tablets */}
        <Reveal className="mx-auto mt-4 max-w-xl text-center lg:hidden">
          <p className="text-[15px] leading-7 text-muted">{personalInfo.summary}</p>
        </Reveal>

        <div style={{ animationDelay: "350ms" }} className="rise mt-14 md:mt-20">
          <SignalTrace />
        </div>
      </div>
    </section>
  );
}
