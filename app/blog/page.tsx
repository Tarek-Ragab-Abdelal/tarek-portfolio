import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Engineering notes, architecture guides, and product implementation insights by Tarek Ragab.",
  alternates: {
    canonical: "/blog/",
    types: {
      "application/rss+xml": "/feed.xml"
    }
  }
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="container py-16 md:py-24">
        <Reveal>
          <SectionHeader
            as="h1"
            label="Blog"
            title="Engineering notes"
            description="Architecture, reliability and IoT write-ups, mostly from problems I hit in client and product work."
            aside={
              <a href="/feed.xml" className="inline-flex items-center gap-1.5 text-sm text-soft transition-colors hover:text-ink">
                Subscribe via RSS <ArrowRight size={16} strokeWidth={1.5} />
              </a>
            }
          />
        </Reveal>

        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={Math.min(i, 5) * 0.04} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-150 hover:border-[#2f3442]"
                >
                  {post.coverImage && (
                    <div className="relative aspect-[16/9] border-b border-line bg-deep">
                      <Image src={post.coverImage} alt="" fill sizes="(max-width: 768px) 100vw, 540px" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs tabular-nums text-muted">
                      {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })} ·{" "}
                      {post.readingTimeMinutes} min read
                    </p>
                    <h2 className="mt-3 text-lg font-medium leading-7 text-ink transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted">{post.excerpt}</p>
                    <p className="mt-auto pt-5 font-mono text-xs text-[#5b6273]">{post.tags.join(" · ")}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  );
}
