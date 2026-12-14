import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { ProjectShowcase } from "@/components/site/project-showcase";
import { SkillGroups } from "@/components/site/skill-groups";
import { HeroSection } from "@/components/site/hero-section";
import { ExperienceGroup } from "@/components/site/experience-timeline";
import { SectionConnector, SectionDot } from "@/components/site/section-thread";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { getFeaturedPosts } from "@/lib/blog";
import { ReviewsSection } from "@/components/site/reviews-section";
import { experiences, featuredProjects, personalInfo, reviews, skillGroups } from "@/lib/portfolio-data";

const principles = [
  {
    title: "Design for the failure path",
    body: "Retries, duplicate events, tenant leaks and silent zero-result rules are where systems break. I design for them first and write about them.",
    href: "/blog/idempotency-keys-not-just-for-payments",
    link: "Idempotency keys beyond payments"
  },
  {
    title: "Ship the pipeline with the feature",
    body: "CI/CD, migrations and deploy scripts are part of the work, not a follow-up ticket. At Limaz that cut deployment time by 90%.",
    href: "/blog/worker-needs-its-own-architecture",
    link: "Why workers need their own architecture"
  },
  {
    title: "Keep the client in the loop",
    body: "Most of my freelance work grew past its first scope because clients could see the plan and the tradeoffs while it was being built.",
    href: "#reviews",
    link: "What clients say"
  }
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function HomePage() {
  const recentPosts = getFeaturedPosts(3);
  const contactChannels = [
    { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: Mail },
    { label: "Upwork", value: "Top Rated, 100% Job Success", href: personalInfo.links.upwork, icon: BriefcaseBusiness },
    { label: "LinkedIn", value: "in/tarek-ragab", href: personalInfo.links.linkedin, icon: Linkedin },
    { label: "GitHub", value: "Tarek-Ragab-Abdelal", href: personalInfo.links.github, icon: Github }
  ] as const;

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />

        <SectionConnector />
        <SectionDot />

        <section id="about" className="container py-20">
          <Reveal>
            <SectionHeader
              label="About"
              title="How I work"
              description="I take systems from architecture to production: the data model, the backend, the dashboard and the deploy. Three habits run through all of it."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <h3 className="text-base font-medium text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
                  <Link
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-soft transition-colors duration-150 hover:text-ink"
                  >
                    {item.link} <ArrowRight size={16} strokeWidth={1.5} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <SectionConnector />
        <SectionDot />

        <section id="skills" className="container py-20">
          <Reveal>
            <SectionHeader
              label="Skills"
              title="Stack, from firmware to cloud"
              description="What I reach for day to day, grouped by layer. The newest work is TypeScript on Google Cloud; the oldest still runs on ESP32s."
            />
          </Reveal>
          <Reveal className="mt-10">
            <SkillGroups groups={skillGroups} />
          </Reveal>
        </section>

        <SectionConnector />
        <SectionDot />

        <section id="projects" className="container py-20">
          <Reveal>
            <SectionHeader
              label="Projects"
              title="Shipped from idea to deployment"
              description="Each link says where it goes: the live app, the source, a write-up or the original Upwork job. Client work without a public link is marked private."
            />
          </Reveal>
          <div className="mt-10">
            <ProjectShowcase projects={featuredProjects} />
          </div>
        </section>

        <SectionConnector />
        <SectionDot />

        <section id="experience" className="container py-20">
          <Reveal>
            <SectionHeader label="Experience" title="Roles and what I owned" />
          </Reveal>
          <div className="mt-12 space-y-16">
            <ExperienceGroup
              title="Employment"
              note="Hired roles · full-time, part-time and internship"
              experiences={experiences.filter((e) => e.engagement === "employment")}
            />
            <ExperienceGroup
              title="Freelance"
              note="Scoped contracts through Upwork"
              experiences={experiences.filter((e) => e.engagement === "freelance")}
            />
          </div>
        </section>

        <SectionConnector />
        <SectionDot />

        <section id="reviews" className="container py-20">
          <Reveal>
            <SectionHeader
              label="Reviews"
              title="What clients say"
              description="Quoted from Upwork contracts and colleagues."
            />
          </Reveal>
          <div className="mt-10">
            <ReviewsSection reviews={reviews} />
          </div>
        </section>

        <SectionConnector />
        <SectionDot />

        <section id="blog" className="container py-20">
          <Reveal>
            <SectionHeader
              label="Blog"
              title="Engineering notes"
              description="Write-ups on architecture, reliability and IoT, mostly from problems I hit in real projects."
              aside={
                <div className="flex gap-6 text-sm">
                  <Link href="/blog" className="inline-flex items-center gap-1.5 text-soft transition-colors hover:text-ink">
                    All articles <ArrowRight size={16} strokeWidth={1.5} />
                  </Link>
                  <a href="/feed.xml" className="text-muted transition-colors hover:text-ink">
                    RSS
                  </a>
                </div>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {recentPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-150 hover:border-[#2f3442]"
                >
                  {post.coverImage && (
                    <div className="relative aspect-[16/9] border-b border-line bg-deep">
                      <Image src={post.coverImage} alt="" fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs tabular-nums text-muted">
                      {formatDate(post.date)} · {post.readingTimeMinutes} min
                    </p>
                    <h3 className="mt-3 text-base font-medium leading-6 text-ink transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{post.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <SectionConnector />
        <SectionDot />

        <section id="contact" className="container py-20 pb-28">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:p-10">
              <div>
                <SectionHeader
                  label="Contact"
                  title="Let's build something together"
                  description="Available for remote product engineering, platform work and automation projects. Email is fastest; Upwork works for contracts."
                />
                <div className="mt-8 flex flex-col gap-2 font-mono text-xs text-muted">
                  <p className="inline-flex items-center gap-2">
                    <Phone size={16} strokeWidth={1.5} /> {personalInfo.phone}
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <MapPin size={16} strokeWidth={1.5} /> {personalInfo.location} · UTC+2
                  </p>
                </div>
              </div>
              <ul className="divide-y divide-line self-center rounded-xl border border-line bg-bg">
                {contactChannels.map(({ label, value, href, icon: Icon }) => {
                  const external = !href.startsWith("mailto:");
                  return (
                    <li key={label}>
                      <Link
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className="group flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-raised"
                      >
                        <Icon size={18} strokeWidth={1.5} className="shrink-0 text-muted" />
                        <span className="w-20 shrink-0 text-sm text-muted">{label}</span>
                        <span className="min-w-0 flex-1 truncate text-sm text-ink">{value}</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={1.5}
                          className="shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
