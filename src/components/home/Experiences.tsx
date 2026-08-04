import Image from "next/image";
import { Spiral, Clock, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { experiences } from "@/data/index";

export const Experiences = () => (
  <section id="pengalaman" className="py-16 md:py-24 bg-stone-100">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeading
        kicker="Pengalaman"
        title="Belajar Membatik Langsung"
        lede="Cocok untuk rombongan sekolah, keluarga, hingga wisatawan perorangan yang ingin mencoba memegang canting."
      />
      <div className="grid md:grid-cols-2 gap-8">
        {experiences.map((exp) => (
          <Card key={exp.id} variant="hover-lift">
            <div className="relative aspect-[16/9]">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt={exp.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold mb-2">{exp.title}</h3>
              <p className="text-sm text-stone-600 mb-4">{exp.desc}</p>
              <div className="flex items-center gap-4 text-xs text-stone-500 mb-4">
                <span className="inline-flex items-center gap-1"><Clock className="size-4" />{exp.duration}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-terracotta-600">{exp.price}</span>
              </div>
              <Button size="sm" variant="secondary">
                Reservasi
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);