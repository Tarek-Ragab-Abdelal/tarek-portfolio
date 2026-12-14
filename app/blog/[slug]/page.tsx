import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { SITE_URL, personalInfo } from "@/lib/portfolio-data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const dynamic = "force-static";
export const revalidate = false;
export const runtime = "nodejs";

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
    authors: [{ name: personalInfo.name, url: SITE_URL }],
    keywords: post.tags,
    openGraph: {
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}/`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [personalInfo.name],
      images: post.coverImage ? [{ url: post.coverImage }] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const relatedPosts = getRelatedPosts(post.slug, post.tags, 3);
  const articleUrl = `${SITE_URL}/blog/${post.slug}/`;
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: personalInfo.name,
      url: SITE_URL
    },
    publisher: {
      "@type": "Person",
      name: personalInfo.name,
      url: SITE_URL
    },
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    image: post.coverImage ? [`${SITE_URL}${post.coverImage}`] : undefined,
    keywords: post.tags.join(", ")
  };

  const sourceLabel = post.sourceUrl?.includes("linkedin.com") ? "Originally posted on LinkedIn" : "Original source";

  return (
    <>
      <Navbar />
      <main className="container py-12 md:py-20">
        <article className="mx-auto max-w-[720px]">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft size={16} strokeWidth={1.5} /> All articles
          </Link>

          <header className="mt-8 border-b border-line pb-8">
            <p className="font-mono text-xs tabular-nums text-muted">
              {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} ·{" "}
              {post.readingTimeMinutes} min read
            </p>
            <h1 className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.02em] text-ink md:text-[40px]">{post.title}</h1>
            <p className="mt-4 text-lg leading-8 text-soft">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="font-mono text-xs text-[#5b6273]">{post.tags.join(" · ")}</p>
              {post.sourceUrl && (
                <Link
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-soft transition-colors hover:text-ink"
                >
                  {sourceLabel} <ExternalLink size={14} strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </header>

          {post.coverImage && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-deep">
              <Image src={post.coverImage} alt={`Diagram for ${post.title}`} fill priority sizes="(max-width: 768px) 100vw, 720px" className="object-cover" />
            </div>
          )}

          <section
            className="prose prose-invert mt-10 max-w-none prose-p:leading-7 prose-li:leading-7"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          <footer className="mt-12 flex items-center gap-4 rounded-2xl border border-line bg-surface p-6">
            <span aria-hidden="true" className="pad shrink-0" />
            <p className="text-sm leading-6 text-soft">
              Written by {personalInfo.name}, {personalInfo.title.toLowerCase()} in {personalInfo.location}.{" "}
              <Link href="/#contact" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                Get in touch
              </Link>
            </p>
          </footer>
        </article>

        {relatedPosts.length > 0 && (
          <section className="mx-auto mt-20 max-w-[1080px]">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xl font-medium text-ink">Related notes</h2>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-soft transition-colors hover:text-ink">
                All articles <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group rounded-2xl border border-line bg-surface p-6 transition-colors duration-150 hover:border-[#2f3442]"
                >
                  <p className="font-mono text-xs tabular-nums text-muted">
                    {new Date(relatedPost.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                  </p>
                  <h3 className="mt-3 text-base font-medium leading-6 text-ink transition-colors group-hover:text-accent">
                    {relatedPost.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{relatedPost.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
    </>
  );
}
