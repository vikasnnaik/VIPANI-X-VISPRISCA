import React from "react";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { blogPosts } from "@/data/resources";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Articles & Insights | Vipani Business Technology",
  description:
    "Practical essays and technical insights on business systems, ERP architectures, custom software, digital commerce, and operational scale.",
  path: "/resources/blog",
});

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      <Navbar />

      <div className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-6 pb-8 border-b border-border">
            <div className="text-xs font-mono uppercase tracking-widest text-muted flex items-center space-x-2">
              <Link href="/resources" className="hover:text-foreground">Resources</Link>
              <span>/</span>
              <span className="text-brand-600 font-semibold">Blog & Insights</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.12]">
              Articles & practical technology essays.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We write about real operational challenges: overcoming spreadsheet bottlenecks, building scalable B2B commerce, avoiding vendor lock-in, and integrating enterprise systems.
            </p>
          </div>

          {/* Articles Listing */}
          <div className="divide-y divide-border">
            {blogPosts.map((post) => (
              <div
                key={post.slug}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group"
              >
                <div className="lg:col-span-3 space-y-1 text-xs font-mono text-muted">
                  <div className="text-brand-600 font-semibold">{post.category}</div>
                  <div>{post.publishedAt}</div>
                  <div>{post.readTimeOrDuration}</div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <Link href={`/resources/blog/${post.slug}`}>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-brand-600 transition-colors font-display">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-sm text-muted leading-relaxed">
                    {post.summary}
                  </p>

                  <div className="pt-2 text-xs font-mono text-muted">
                    By {post.author.name} · {post.author.role}
                  </div>
                </div>

                <div className="lg:col-span-2 lg:text-right pt-2">
                  <Link
                    href={`/resources/blog/${post.slug}`}
                    className="inline-flex items-center text-xs font-mono font-medium text-foreground hover:text-brand-500 transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
