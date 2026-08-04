"use client";

import { useState } from "react";
import { MapPin, Clock, WhatsappLogo, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { site } from "@/lib/site";

export const Contact = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Halo Kampung Batik Jetis, saya ${name}. ${message}`
    );
    window.open(`https://wa.me/${site.wa.replace(/\D/g, "")}?text=${text}`, "_blank");
  };

  return (
    <section id="kontak" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <SectionHeading
          kicker="Kunjungi"
          title="Kampung Batik Jetis Menantimu"
          lede="Lokasi strategis di pusat kota Sidoarjo, dekat dengan Alun-alun dan Stasiun Sidoarjo."
        />
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Map + info */}
          <Card className="overflow-hidden">
            <iframe
              src={site.mapsEmbed}
              className="w-full h-72 border-0"
              loading="lazy"
              title="Lokasi Kampung Batik Jetis"
            />
            <div className="p-6 space-y-4">
              <p className="flex items-start gap-3 text-sm text-stone-700">
                <MapPin className="size-5 text-terracotta-600 shrink-0 mt-0.5" />
                {site.address}
              </p>
              <p className="flex items-center gap-3 text-sm text-stone-700">
                <Clock className="size-5 text-terracotta-600 shrink-0" />
                Buka setiap hari 08:00 – 17:00 WIB
              </p>
              <p className="flex items-center gap-3 text-sm text-stone-700">
                <WhatsappLogo className="size-5 text-terracotta-600 shrink-0" />
                {site.wa}
              </p>
            </div>
          </Card>

          {/* Form */}
          <Card className="p-6 md:p-8">
            <h3 className="font-display text-xl font-semibold mb-2">Rencanakan Kunjunganmu</h3>
            <p className="text-sm text-stone-600 mb-6">
              Kirim pesan melalui WhatsApp, tim kami akan merespons cepat.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1.5">
                  Nama
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama kamu"
                  className="w-full rounded-md border border-stone-200 px-3 py-2 text-sm focus:outline-2 focus:outline-terracotta-600"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1.5">
                  Pesan
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Contoh: Saya ingin reservasi workshop untuk rombongan sekolah"
                  className="w-full rounded-md border border-stone-200 px-3 py-2 text-sm focus:outline-2 focus:outline-terracotta-600 resize-none"
                />
              </div>
              <Button type="submit" className="w-full">
                <WhatsappLogo className="size-5" weight="fill" />
                Kirim via WhatsApp
              </Button>
              <p className="text-xs text-stone-400 text-center flex items-center justify-center gap-1">
                <EnvelopeSimple className="size-3.5" />
                {site.email}
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};