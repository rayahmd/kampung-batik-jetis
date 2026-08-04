"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";

export const Hero = () => (
  <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-stone-900">
    {/* Background image placeholder */}
    <div className="absolute inset-0 bg-stone-800" />
    <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/60 to-stone-900/30" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24 md:py-32 w-full">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-white"
        >
          <span className="inline-flex items-center gap-2 bg-terracotta-600/20 text-terracotta-300 border border-terracotta-500/30 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-6">
            <Calendar className="size-4" />
            Sejak 1675
          </span>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-balance">
            Jelajahi Pesona Batik Tulis Bersejarah Sejak 1675
          </h1>

          <p className="text-lg text-stone-300 leading-relaxed mb-8 max-w-lg">
            Rasakan pengalaman otentik menyusuri gang bersejarah, belajar canting dari pengrajin lokal, dan temukan motif klasik Jetisan yang legendaris.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/artikel">
              <Button variant="secondary" size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                Jelajahi Artikel
                <ArrowRight className="size-5" />
              </Button>
            </Link>
            <Button variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
              Kunjungi Kampung
            </Button>
          </div>
        </motion.div>

        {/* Right: Image placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-stone-700 border border-stone-600/30">
            <Image
              src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80"
              alt="Pengrajin batik Jetis sedang membatik"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Pengunjung Tahun Ini</p>
            <p className="text-2xl font-display font-bold text-terracotta-600">500+</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);