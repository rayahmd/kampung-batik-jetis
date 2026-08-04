import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { articles } from "@/data/articles";

export const LatestArticles = () => {
  const latest = articles.slice(0, 3);
  // use unique images per article for visual variety
  const images = [
    "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
  ];
  return (
    <section className="py-16 md:py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <SectionHeading
            kicker="Artikel"
            title="Cerita & Warisan Jetis"
            lede="Eksplorasi mendalam tentang sejarah, motif, dan kisah pengrajin batik Jetis."
            className="mb-0 text-left md:text-center"
          />
          <Link
            href="/artikel"
            className="inline-flex items-center gap-1 text-sm font-semibold text-terracotta-600 hover:text-terracotta-700 shrink-0"
          >
            Lihat Semua Artikel
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {latest.map((a, i) => (
            <Link key={a.slug} href={`/artikel/${a.slug}`} className="group">
              <Card variant="hover-lift" className="h-full">
                <div className="relative aspect-[16/10] bg-stone-200 overflow-hidden">
                  <Image
                    src={images[i % images.length]}
                    alt={a.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-stone-500 mb-3">
                    <span className="inline-flex items-center gap-1 font-semibold text-terracotta-600">
                      {a.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {a.date}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug mb-2 group-hover:text-terracotta-700 transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-sm text-stone-600 line-clamp-2">{a.excerpt}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};