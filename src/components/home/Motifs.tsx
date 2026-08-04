import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { motifs } from "@/data/index";

export const Motifs = () => (
  <section id="motif" className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeading
        kicker="Koleksi"
        title="Motif Ikonik Jetisan"
        lede="Setiap goresan kain batik Jetis menyimpan cerita kebudayaan pesisiran Sidoarjo."
      />
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {motifs.map((m) => (
          <Card key={m.id} variant="hover-lift">
            <div className="relative aspect-[4/3] bg-stone-200">
              <Image
                src={m.image}
                alt={m.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
              />
              <span className="absolute top-3 left-3 bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded-full">
                {m.meta}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold mb-2">{m.name}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{m.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);