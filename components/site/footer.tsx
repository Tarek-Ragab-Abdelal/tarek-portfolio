import Link from "next/link";
import { personalInfo } from "@/lib/portfolio-data";

const links = [
  { label: "Blog", href: "/blog" },
  { label: "RSS", href: "/feed.xml" },
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "GitHub", href: personalInfo.links.github },
  { label: "LinkedIn", href: personalInfo.links.linkedin },
  { label: "Upwork", href: personalInfo.links.upwork }
];

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container flex flex-col items-center justify-between gap-4 font-mono text-xs text-muted sm:flex-row">
        <p className="tabular-nums">
          © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
        </p>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <li key={l.label}>
                <Link
                  href={l.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="transition-colors hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
