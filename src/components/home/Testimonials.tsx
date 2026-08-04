import { Quotes } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { testimonials } from "@/data/index";

export const Testimonials = () => (
  <section className="py-16 md:py-24 bg-stone-100">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeading
        kicker="Ulasan"
        title="Kata Mereka Tentang Jetis"
        lede="Pengalaman pengunjung yang telah merasakan kehangatan Kampung Batik Jetis."
      />
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {testimonials.map((t, i) => (
          <Card key={i} className="p-8">
            <Quotes className="size-8 text-terracotta-500 mb-4" weight="fill" />
            <blockquote className="font-display text-lg leading-relaxed text-stone-800 mb-6">
              "{t.quote}"
            </blockquote>
            <footer className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-terracotta-100 text-terracotta-700 flex items-center justify-center font-semibold">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900">{t.name}</p>
                <p className="text-xs text-stone-500">{t.role}</p>
              </div>
            </footer>
          </Card>
        ))}
      </div>
    </div>
  </section>
);