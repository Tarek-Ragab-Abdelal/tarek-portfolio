import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, FileText, Github } from "lucide-react";
import type { FeaturedProject, ProjectLink, ProjectLinkKind } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

const LINK_META: Record<ProjectLinkKind, { label: string; icon: typeof Github }> = {
  live: { label: "Live app", icon: ArrowUpRight },
  code: { label: "Source", icon: Github },
  article: { label: "Write-up", icon: FileText },
  upwork: { label: "Upwork job", icon: BriefcaseBusiness }
};

function ProjectLinks({ links }: Readonly<{ links: ProjectLink[] }>) {
  if (links.length === 0) {
    return <p className="font-mono text-xs text-[#4a5163]">Client work · private</p>;
  }

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {links.map(({ kind, href }) => {
        const { label, icon: Icon } = LINK_META[kind];
        const external = !href.startsWith("/");
        return (
          <li key={kind + href}>
            <Link
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className={`inline-flex items-center gap-1.5 text-sm transition-colors duration-150 ${
                kind === "live" ? "text-accent hover:text-ink" : "text-soft hover:text-ink"
              }`}
            >
              <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Stack({ items }: Readonly<{ items: string[] }>) {
  return <p className="font-mono text-xs leading-5 text-muted">{items.join(" · ")}</p>;
}

type Screen = NonNullable<FeaturedProject["screens"]>[number];

function Phone({ screen, className }: Readonly<{ screen: Screen; className: string }>) {
  return (
    <div className={`absolute overflow-hidden rounded-[30px] border border-[#2f3442] bg-bg p-[5px] shadow-[0_32px_64px_-24px_rgba(0,0,0,0.9)] ${className}`}>
      <img
        src={screen.src}
        alt={screen.alt}
        width={390}
        height={844}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-[25px]"
      />
    </div>
  );
}

// Three screens of the app on the card's own dot grid: one in front, two behind it,
// all running past the card's bottom edge so they read as devices set into the card.
function ScreenStage({ screens, note }: Readonly<{ screens: Screen[]; note?: string }>) {
  const [front, left, right] = screens;
  return (
    <div className="relative h-[340px] sm:h-[400px] lg:h-full lg:min-h-[480px]">
      <div aria-hidden="true" className="trace-field absolute inset-0" />
      {note && (
        <p className="absolute left-4 top-4 z-20 flex items-center gap-2 font-mono text-xs text-muted">
          <span aria-hidden="true" className="pad pad-muted" />
          {note}
        </p>
      )}
      {left && (
        <Phone
          screen={left}
          className="-bottom-[110px] left-1/2 w-[150px] -translate-x-[calc(50%+104px)] brightness-[0.7] transition-[transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[calc(50%+116px)] group-hover:brightness-[0.85] sm:w-[176px] sm:-translate-x-[calc(50%+128px)] sm:group-hover:-translate-x-[calc(50%+142px)] lg:-bottom-[96px] lg:w-[220px] lg:-translate-x-[calc(50%+160px)] lg:group-hover:-translate-x-[calc(50%+176px)]"
        />
      )}
      {right && (
        <Phone
          screen={right}
          className="-bottom-[110px] left-1/2 w-[150px] translate-x-[calc(-50%+104px)] brightness-[0.7] transition-[transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[calc(-50%+116px)] group-hover:brightness-[0.85] sm:w-[176px] sm:translate-x-[calc(-50%+128px)] sm:group-hover:translate-x-[calc(-50%+142px)] lg:-bottom-[96px] lg:w-[220px] lg:translate-x-[calc(-50%+160px)] lg:group-hover:translate-x-[calc(-50%+176px)]"
        />
      )}
      {front && (
        <Phone
          screen={front}
          className="-bottom-[90px] left-1/2 z-10 w-[176px] -translate-x-1/2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 sm:w-[204px] lg:-bottom-[64px] lg:w-[260px]"
        />
      )}
    </div>
  );
}

function Highlights({ items }: Readonly<{ items: string[] }>) {
  return (
    <ul className="space-y-3">
      {items.map((h) => (
        <li key={h} className="flex gap-3 text-sm leading-6 text-soft">
          <span aria-hidden="true" className="pad pad-muted mt-2 shrink-0" />
          {h}
        </li>
      ))}
    </ul>
  );
}

// A product with screens: text on one side, the stage on the other, alternating sides
function CaseCard({ project, flip }: Readonly<{ project: FeaturedProject; flip: boolean }>) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-150 hover:border-[#2f3442] lg:grid-cols-2">
      <div className={`flex flex-col p-6 md:p-10 ${flip ? "lg:order-2" : ""}`}>
        <p className="font-mono text-xs text-muted">{project.company}</p>
        <h3 className="mt-3 text-2xl font-medium tracking-[-0.01em] text-ink">{project.title}</h3>
        <p className="mt-2 text-[15px] leading-6 text-soft">{project.tagline}</p>
        <p className="mt-4 text-sm leading-6 text-muted">{project.summary}</p>
        <div className="mt-6 border-t border-line pt-6">
          <Highlights items={project.highlights} />
        </div>
        <div className="mt-auto space-y-4 pt-8">
          <Stack items={project.stack} />
          <ProjectLinks links={project.links} />
        </div>
      </div>
      <div className={`border-t border-line lg:border-t-0 ${flip ? "lg:order-1 lg:border-r" : "lg:border-l"}`}>
        {project.screens && <ScreenStage screens={project.screens} note={project.screensNote} />}
      </div>
    </article>
  );
}

// A product without screens: one slim row
function RowCard({ project }: Readonly<{ project: FeaturedProject }>) {
  return (
    <article className="grid gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors duration-150 hover:border-[#2f3442] md:grid-cols-[1fr_auto] md:items-end md:gap-8">
      <div>
        <p className="font-mono text-xs text-muted">{project.company}</p>
        <h3 className="mt-3 text-lg font-medium text-ink">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-soft">{project.tagline}</p>
      </div>
      <div className="space-y-4 md:text-right">
        <Stack items={project.stack} />
        <div className="md:flex md:justify-end">
          <ProjectLinks links={project.links} />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: Readonly<{ project: FeaturedProject }>) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-150 hover:border-[#2f3442]">
      <p className="font-mono text-xs text-muted">{project.company}</p>
      <h3 className="mt-3 text-lg font-medium text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-6 text-soft">{project.tagline}</p>
      <div className="mt-auto space-y-4 pt-6">
        <Stack items={project.stack} />
        <ProjectLinks links={project.links} />
      </div>
    </article>
  );
}

export function ProjectShowcase({ projects }: Readonly<{ projects: FeaturedProject[] }>) {
  const products = projects.filter((p) => p.kind === "product");
  const client = projects.filter((p) => p.kind === "client");
  const withScreens = products.filter((p) => p.screens?.length);
  const withoutScreens = products.filter((p) => !p.screens?.length);

  return (
    <div className="space-y-16">
      <div>
        <h3 className="mb-6 text-sm font-medium text-soft">Own products</h3>
        <div className="space-y-4">
          {withScreens.map((project, i) => (
            <Reveal key={project.id}>
              <CaseCard project={project} flip={i % 2 === 1} />
            </Reveal>
          ))}
          {withoutScreens.map((project) => (
            <Reveal key={project.id}>
              <RowCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-6 text-sm font-medium text-soft">Client and employer work</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {client.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
