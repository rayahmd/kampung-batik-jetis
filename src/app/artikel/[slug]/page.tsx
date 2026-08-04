import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { articles } from "@/data/articles";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: `${article.title} | Kampung Batik Jetis`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            image: article.image,
            datePublished: article.date,
            author: { "@type": "Organization", name: "Kampung Batik Jetis" },
          }),
        }}
      />
      <Header />
      <main>
        <article className="bg-stone-50 pt-16 pb-24">
          <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
            {/* Hero Image */}
            <div className="relative aspect-[16/9] bg-stone-200 rounded-xl overflow-hidden mb-8">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-xs text-stone-500 mb-4">
              <span className="font-semibold text-terracotta-600 bg-terracotta-50 px-2 py-1 rounded-full">
                {article.category}
              </span>
              <span>{article.date}</span>
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl font-bold leading-snug mb-6">
              {article.title}
            </h1>

            {/* Content */}
            <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed space-y-4">
              {article.content.split("\n\n").map((para, i) => {
                if (para.startsWith("# ")) {
                  const title = para.replace("# ", "");
                  return (
                    <h2 key={i} className="font-display text-xl font-semibold text-stone-900 mt-8 mb-3">
                      {title}
                    </h2>
                  );
                }
                if (para.startsWith("### ")) {
                  const title = para.replace("### ", "");
                  return (
                    <h3 key={i} className="font-display text-lg font-semibold text-stone-800 mt-6 mb-2">
                      {title}
                    </h3>
                  );
                }
                if (para.startsWith("1.") || para.startsWith("2.") || para.startsWith("3.")) {
                  const items = para.split("\n").filter((l) => l.trim());
                  return (
                    <ul key={i} className="list-disc pl-6 space-y-2">
                      {items.map((item, j) => (
                        <li key={j}>{item.replace(/^\d+\.\s*/, "")}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={i}>{para}</p>;
              })}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}