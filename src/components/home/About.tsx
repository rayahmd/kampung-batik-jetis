import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/home/FeatureCard";

export const About = () => (
  <section id="tentang" className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeading
        kicker="Tentang Kami"
        title="Kampung Batik Jetis"
        lede="Pusat kerajinan batik tulis tertua di Sidoarjo yang menjaga keaslian proses pembuatan batik tulis tradisional secara turun-temurun."
      />
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <FeatureCard
          icon="Clock"
          title="Sejarah Panjang"
          desc="Berdiri sejak abad ke-17, dipelopori oleh Mbah Merto yang membawa tradisi batik ke Jetis Sidoarjo."
        />
        <FeatureCard
          icon="Palette"
          title="Warna Abangan"
          desc="Terkenal dengan warna merah menyala khas Sidoarjo yang penuh makna keberanian."
        />
        <FeatureCard
          icon="Hand"
          title="Proses Tradisional"
          desc="Dibuat langsung menggunakan canting dan malam oleh pengrajin berpengalaman puluhan tahun."
        />
      </div>
    </div>
  </section>
);