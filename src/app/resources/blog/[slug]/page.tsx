import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata, metaDescription, firstSentence, breadcrumbSchema, faqSchema, serviceSchema, articleSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { blogPosts, BlogPost } from "@/data/resources";
import { ArrowLeft, Check, ArrowRight } from "lucide-react";

/** "November 2026" → "2026-11-01" (schema.org needs ISO dates). */
function toIsoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(/^\d{4}-\d{2}/.test(value) ? value : `1 ${value}`);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | Vipani" };
  return buildMetadata({
    title: post.title.length > 58 ? post.title : `${post.title} | Vipani`,
    description: metaDescription(post.summary, firstSentence(post.summary)),
    path: `/resources/blog/${post.slug}`,
    type: "article",
    publishedTime: toIsoDate(post.publishedAt),
  });
}

export default async function BlogPostReaderPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            description: post.summary,
            path: `/resources/blog/${post.slug}`,
            datePublished: toIsoDate(post.publishedAt),
          }),
          breadcrumbSchema([
            { name: "Articles", path: "/resources/blog" },
            { name: post.title, path: `/resources/blog/${post.slug}` },
          ]),
        ]}
      />
      <Navbar />

      <article className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Top Breadcrumb */}
          <div>
            <Link
              href="/resources/blog"
              className="inline-flex items-center text-xs font-mono text-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              <span>Back to Articles</span>
            </Link>
          </div>

          {/* Article Header */}
          <div className="space-y-4 pb-8 border-b border-border">
            <div className="flex items-center space-x-3 text-xs font-mono text-muted">
              <span className="text-brand-600 font-semibold">{post.category}</span>
              <span>·</span>
              <span>{post.publishedAt}</span>
              <span>·</span>
              <span>{post.readTimeOrDuration}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed font-normal">
              {post.summary}
            </p>

            <div className="pt-2 text-xs font-mono text-muted">
              Written by <span className="text-foreground font-medium">{post.author.name}</span> · {post.author.role}
            </div>
          </div>

          {/* Key Takeaways Box */}
          <div className="p-6 bg-[#F7F8FA] rounded-2xl border border-border space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-600 font-semibold">
              Executive Takeaways
            </div>
            <div className="space-y-2">
              {post.keyTakeaways.map((takeaway) => (
                <div key={takeaway} className="flex items-start text-xs sm:text-sm text-foreground/90 space-x-2.5">
                  <Check className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Article Body */}
          <div className="space-y-6 text-base sm:text-lg text-foreground/90 leading-relaxed font-normal">
            {post.contentParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Bottom Conversion Box */}
          <div className="p-8 bg-white rounded-2xl border border-border space-y-4">
            <h3 className="text-xl font-bold text-foreground font-display">
              Facing this operational challenge in your business?
            </h3>
            <p className="text-sm text-muted">
              Our systems architecture team is available to review your current processes and evaluate practical, scalable solutions.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-mono font-medium text-foreground hover:text-brand-500 transition-colors"
              >
                <span>Request a consultation</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>

        </div>
      </article>

      <Footer />
    </main>
  );
}
