import Link from "next/link";
import { Linkedin } from "lucide-react";
import type { Review } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

function Attribution({ review }: Readonly<{ review: Review }>) {
  return (
    <footer className="mt-6 flex items-start justify-between gap-4 border-t border-line pt-4">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-medium text-ink">
          {review.author}
          {review.linkedin && (
            <Link
              href={review.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${review.author} on LinkedIn`}
              className="text-muted transition-colors hover:text-ink"
            >
              <Linkedin size={16} strokeWidth={1.5} />
            </Link>
          )}
        </p>
        <p className="mt-0.5 text-sm text-muted">
          {review.role && `${review.role}, `}
          {review.companyUrl ? (
            <Link href={review.companyUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
              {review.company}
            </Link>
          ) : (
            review.company
          )}
        </p>
        {review.project && <p className="mt-2 font-mono text-xs text-[#5b6273]">{review.project}</p>}
      </div>
      <p className="shrink-0 font-mono text-xs tabular-nums text-muted">
        {review.rating.toFixed(1)}
        {review.source && ` · ${review.source}`}
      </p>
    </footer>
  );
}

export function ReviewsSection({ reviews }: Readonly<{ reviews: Review[] }>) {
  const [first, second, ...rest] = reviews;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {[first, second].filter(Boolean).map((review) => (
          <Reveal key={review.author}>
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 md:p-8">
              <blockquote className="text-lg leading-8 text-ink">“{review.content}”</blockquote>
              <div className="mt-auto">
                <Attribution review={review} />
              </div>
            </figure>
          </Reveal>
        ))}
      </div>
      <div className="gap-4 sm:columns-2 lg:columns-3">
        {rest.map((review) => (
          <Reveal key={review.author} className="mb-4 break-inside-avoid">
            <figure className="rounded-2xl border border-line bg-surface p-6">
              <blockquote className="text-sm leading-6 text-soft">“{review.content}”</blockquote>
              <Attribution review={review} />
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
