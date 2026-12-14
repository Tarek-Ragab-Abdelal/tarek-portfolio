// A short copper trace with a solder pad between sections. Static: no motion, no glow.
export function SectionConnector({ height = "48px" }: Readonly<{ height?: string }>) {
  return (
    <div aria-hidden="true" className="flex justify-center">
      <div className="w-px bg-line" style={{ height }} />
    </div>
  );
}

export function SectionDot() {
  return (
    <div aria-hidden="true" className="flex justify-center">
      <span className="pad pad-muted" />
    </div>
  );
}
