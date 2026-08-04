import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "@/components/article/ArticleCard";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Artikel — Cerita & Warisan Batik Jetis",
  description:
    "Eksplorasi sejarah, motif, dan kisah pengrajin batik tulis Kampung Batik Jetis Sidoarjo. Artikel edukasi budaya untuk wisatawan, pelajar, dan pecinta batik.",
};

export default function ArticlesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-stone-100 pt-16 pb-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <SectionHeading
              kicker="Blog & Edukasi"
              title="Cerita dari Kampung Batik"
              lede="Sejarah panjang, filosofi motif, dan tips wisata edukasi dari Kampung Batik Jetis Sidoarjo."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((a) => (
                <ArticleCard key={a.slug} slug={a.slug} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}