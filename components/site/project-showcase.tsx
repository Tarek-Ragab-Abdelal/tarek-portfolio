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

function FeaturedCard({ project }: Readonly<{ project: FeaturedProject }>) {
  return (
    <article className="grid gap-8 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8">
      <div className="flex flex-col">
        <p className="font-mono text-xs text-muted">{project.company}</p>
        <h3 className="mt-3 text-2xl font-medium tracking-[-0.01em] text-ink">{project.title}</h3>
        <p className="mt-2 text-[15px] leading-6 text-soft">{project.tagline}</p>
        <p className="mt-4 text-sm leading-6 text-muted">{project.summary}</p>
        <div className="mt-auto space-y-4 pt-6">
          <Stack items={project.stack} />
          <ProjectLinks links={project.links} />
        </div>
      </div>
      <ul className="space-y-3 self-center border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-6 text-soft">
            <span aria-hidden="true" className="pad pad-muted mt-2 shrink-0" />
            {h}
          </li>
        ))}
      </ul>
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
  const [lead, ...otherProducts] = products;

  return (
    <div className="space-y-16">
      <div>
        <h3 className="mb-6 text-sm font-medium text-soft">Own products</h3>
        <div className="space-y-4">
          {lead && (
            <Reveal>
              <FeaturedCard project={lead} />
            </Reveal>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {otherProducts.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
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
