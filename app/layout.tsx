import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const viewport: Viewport = { themeColor: "#0b0d14", colorScheme: "dark" };
import { SITE_URL, faqs, featuredProjects, personalInfo } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${personalInfo.name} | Senior Full-Stack Engineer`,
    template: `%s | ${personalInfo.name}`
  },
  description:
    "Tarek Ragab, senior full-stack engineer in Cairo. Multi-tenant SaaS, data pipelines, n8n and AI automation, and IoT systems from firmware to dashboard.",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`
    }
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${personalInfo.name} | Senior Full-Stack Engineer`,
    description:
      "Senior full-stack engineer building multi-tenant platforms, data pipelines and the IoT systems that feed them.",
    images: [{ url: "/images/profile.jpg", width: 1200, height: 630, alt: `${personalInfo.name} profile photo` }]
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | Senior Full-Stack Engineer`,
    description:
      "Senior full-stack engineer building multi-tenant platforms, data pipelines and the IoT systems that feed them.",
    images: ["/images/profile.jpg"]
  },
  keywords: [
    "Tarek Ragab",
    "Senior Full-Stack Engineer",
    "NestJS developer",
    "Next.js developer",
    "n8n automation engineer",
    "IoT firmware engineer",
    ".NET developer",
    "Cairo software engineer"
  ]
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: personalInfo.name,
      jobTitle: personalInfo.title,
      email: personalInfo.email,
      telephone: personalInfo.phone,
      address: { "@type": "PostalAddress", addressLocality: personalInfo.location },
      url: SITE_URL,
      sameAs: [personalInfo.links.github, personalInfo.links.linkedin, personalInfo.links.upwork]
    },
    {
      "@type": "WebSite",
      name: `${personalInfo.name} Portfolio`,
      url: SITE_URL,
      description: personalInfo.summary,
      inLanguage: "en"
    },
    ...featuredProjects
      .filter((p) => p.links.some((l) => l.kind === "code" || l.kind === "live"))
      .map((p) => {
        const code = p.links.find((l) => l.kind === "code")?.href;
        const live = p.links.find((l) => l.kind === "live")?.href;
        return {
          "@type": "SoftwareSourceCode",
          name: p.title,
          description: p.tagline,
          codeRepository: code,
          url: live ?? code ?? SITE_URL,
          programmingLanguage: p.stack.join(", ")
        };
      }),
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer }
      }))
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="bg-bg font-sans text-ink antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
