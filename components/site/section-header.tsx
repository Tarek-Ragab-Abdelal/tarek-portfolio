import type { ReactNode } from "react";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: ReactNode;
  as?: "h1" | "h2";
  aside?: ReactNode;
}

export function SectionHeader({ label, title, description, as: Heading = "h2", aside }: Readonly<SectionHeaderProps>) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="flex items-center gap-2 font-mono text-xs text-muted">
          <span aria-hidden="true" className="pad" />
          {label}
        </p>
        <Heading className="mt-3 text-3xl font-medium tracking-[-0.02em] text-ink md:text-4xl">{title}</Heading>
        {description && <p className="mt-3 max-w-2xl text-[15px] leading-6 text-soft">{description}</p>}
      </div>
      {aside}
    </div>
  );
}
