import Link from "next/link";
import type { ExperienceItem } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

function Company({ exp }: Readonly<{ exp: ExperienceItem }>) {
  if (!exp.link) return <span className="text-soft">{exp.company}</span>;
  return (
    <Link
      href={exp.link}
      target="_blank"
      rel="noreferrer"
      className="text-soft underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-[#3a4050]"
    >
      {exp.company}
    </Link>
  );
}

// One group of roles under a quiet heading, so hired roles and freelance
// contracts read as two separate logs.
export function ExperienceGroup({
  title,
  note,
  experiences
}: Readonly<{ title: string; note: string; experiences: ExperienceItem[] }>) {
  return (
    <div>
      <Reveal className="mb-8 flex flex-col gap-1 border-b border-line pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-medium text-ink">{title}</h3>
        <p className="font-mono text-xs text-muted">{note}</p>
      </Reveal>
      <ExperienceTimeline experiences={experiences} />
    </div>
  );
}

// A log of roles on a single copper trace. Current roles get a lit pad.
export function ExperienceTimeline({ experiences }: Readonly<{ experiences: ExperienceItem[] }>) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-4 left-[3px] top-4 w-px bg-line md:left-[203px]" />
      {experiences.map((exp) => {
        const current = exp.period.includes("Present");
        return (
          <li key={`${exp.company}-${exp.role}-${exp.period}`} className="relative pb-10 last:pb-0">
            <Reveal className="grid gap-2 pl-8 md:grid-cols-[180px_1fr] md:gap-12 md:pl-0">
              <span
                aria-hidden="true"
                className={`pad absolute left-0 top-[7px] md:left-[200px] ${current ? "bg-accent" : "pad-muted"}`}
              />
              <div className="font-mono text-xs leading-5 text-muted md:pt-0.5 md:text-right">
                <p className={`tabular-nums ${current ? "text-accent" : ""}`}>{exp.period}</p>
                <p className="mt-0.5">{exp.type}</p>
              </div>
              <div>
                <h4 className="text-base font-medium text-ink">
                  {exp.role} <span className="text-muted">·</span> <Company exp={exp} />
                </h4>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {exp.highlights.map((h) => (
                    <li key={h} className="max-w-2xl">
                      {h}
                    </li>
                  ))}
                </ul>
                {exp.stack && <p className="mt-3 font-mono text-xs text-[#5b6273]">{exp.stack.join(" · ")}</p>}
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
