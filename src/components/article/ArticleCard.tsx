import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/Card";
import { articles } from "@/data/articles";

export const ArticleCard = ({ slug }: { slug: string }) => {
  const a = articles.find((x) => x.slug === slug);
  if (!a) return null;
  return (
    <Link href={`/artikel/${a.slug}`} className="group h-full block">
      <Card variant="hover-lift" className="h-full">
        <div className="relative aspect-[16/10] bg-stone-200 overflow-hidden">
          <Image
            src={a.image}
            alt={a.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3 text-xs text-stone-500 mb-3">
            <span className="font-semibold text-terracotta-600">{a.category}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              {a.date}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug mb-2 group-hover:text-terracotta-700 transition-colors">
            {a.title}
          </h3>
          <p className="text-sm text-stone-600 line-clamp-2 mb-3">{a.excerpt}</p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-terracotta-600 group-hover:gap-2 transition-all">
            Baca Selengkapnya
            <ArrowRight className="size-4" />
          </span>
        </div>
      </Card>
    </Link>
  );
};