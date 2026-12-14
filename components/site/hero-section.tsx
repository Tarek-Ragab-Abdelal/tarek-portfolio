import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { ProbeField } from "./probe-field";
import { SignalTrace } from "./signal-trace";
import { personalInfo } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <ProbeField />

      <div className="container relative pb-16 pt-12 md:pb-20 md:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <p style={{ animationDelay: "0ms" }} className="rise font-mono text-xs text-muted">
              {personalInfo.location} · {personalInfo.availability}
            </p>

            <h1 style={{ animationDelay: "50ms" }}
              className="rise mt-4 text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-7xl"
            >
              {personalInfo.name}
            </h1>

            <p style={{ animationDelay: "100ms" }} className="rise mt-5 max-w-xl text-lg leading-8 text-soft md:text-xl">
              {personalInfo.headline}
            </p>

            <p style={{ animationDelay: "150ms" }} className="rise mt-4 max-w-xl text-[15px] leading-6 text-muted">
              {personalInfo.summary}
            </p>

            <div style={{ animationDelay: "200ms" }} className="rise mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={personalInfo.links.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-medium text-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[filter,transform] duration-150 ease-out hover:brightness-110 active:scale-[0.98]"
              >
                Hire me on Upwork <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-line bg-raised px-5 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:border-[#2f3442] hover:bg-[#20242f] active:scale-[0.98]"
              >
                <Download size={16} strokeWidth={1.75} /> Download CV
              </a>
            </div>

            <p style={{ animationDelay: "250ms" }} className="rise mt-6 font-mono text-xs text-muted">
              <Link href={personalInfo.links.upwork} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                Top Rated on Upwork · 100% Job Success
              </Link>
              <span className="mx-2 text-line">/</span>
              <Link href={personalInfo.links.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                GitHub
              </Link>
              <span className="mx-2 text-line">/</span>
              <Link href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                LinkedIn
              </Link>
            </p>
          </div>

          <div style={{ animationDelay: "100ms" }} className="rise order-1 lg:order-2 lg:justify-self-end">
            <div className="relative w-[184px] overflow-hidden rounded-2xl border border-line bg-surface sm:w-[240px] lg:w-[320px]">
              <Image
                src="/images/profile.jpg"
                alt={`${personalInfo.name}, standing by the sea`}
                width={640}
                height={640}
                priority
                sizes="(max-width: 640px) 184px, (max-width: 1024px) 240px, 320px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div style={{ animationDelay: "300ms" }} className="rise mt-14 md:mt-20">
          <SignalTrace />
        </div>
      </div>
    </section>
  );
}
