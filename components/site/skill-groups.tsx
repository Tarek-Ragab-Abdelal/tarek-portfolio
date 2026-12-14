import type { SkillGroup } from "@/lib/portfolio-data";

export function SkillGroups({ groups }: Readonly<{ groups: SkillGroup[] }>) {
  return (
    <dl className="grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "1px" }}>
      {groups.map((group) => (
        <div key={group.name} className="bg-surface p-6">
          <dt className="font-mono text-xs text-muted">{group.name}</dt>
          <dd className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm leading-6 text-soft">
            {group.skills.map((skill, i) => (
              <span key={skill}>
                {skill}
                {i < group.skills.length - 1 && <span aria-hidden="true" className="ml-3 text-[#3a4050]">/</span>}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
