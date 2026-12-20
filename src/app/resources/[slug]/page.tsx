import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { ArticleReaderShell } from "@/components/content/ArticleReaderShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) notFound();

  return (
    <main className="qca-shell max-w-3xl py-14 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          author: { "@type": "Person", name: article.authorName },
          publisher: { "@type": "EducationalOrganization", name: SITE.name },
          datePublished: article.publishedAt.toISOString(),
          dateModified: article.updatedAt.toISOString(),
        }}
      />

      <Link
        href="/resources"
        className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold text-quantum-cyan hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Learning Resources
      </Link>

      <Badge tone="blue" className="mb-4">{article.pillar}</Badge>
      <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg text-ink-secondary">{article.excerpt}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-line/70 py-4 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <User className="h-3.5 w-3.5 text-quantum-cyan" />
          {article.authorName}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-quantum-cyan" />
          {article.readingMins} min read
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-quantum-cyan" />
          Published {article.publishedAt.toISOString().slice(0, 10)}
        </span>
      </div>

      <article className="mt-8">
        <ArticleReaderShell content={article.contentMd} />
      </article>

      <div className="qca-feature mt-14 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-ink">Want to go deeper?</h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Explore structured courses or check your readiness with our free diagnostic quiz.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link href="/diagnostic" className={buttonClasses("secondary", "sm")}>Diagnostic Quiz</Link>
          <Link href="/courses" className={buttonClasses("primary", "sm")}>Browse Courses</Link>
        </div>
      </div>
    </main>
  );
}
