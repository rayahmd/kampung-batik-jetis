import Link from "next/link";
import { InstagramLogo, Phone, MapPin, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/site";

export const Footer = () => (
  <footer className="bg-stone-900 text-stone-300">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <span className="size-9 rounded-md bg-terracotta-500 text-white flex items-center justify-center font-display font-bold text-lg">
              J
            </span>
            <span className="font-display text-lg font-semibold text-white">
              {site.name}
            </span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs">
            Pusat kerajinan batik tulis tertua di Sidoarjo. Menjaga warisan leluhur sejak 1675 melalui setiap goresan canting.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-terracotta-400 transition-colors"
              aria-label="Instagram"
            >
              <InstagramLogo className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Tautan Cepat</h3>
          <nav className="space-y-2" aria-label="Footer navigation">
            <Link href="#tentang" className="block text-sm hover:text-terracotta-400 transition-colors">Tentang Kami</Link>
            <Link href="#pengalaman" className="block text-sm hover:text-terracotta-400 transition-colors">Workshop Membatik</Link>
            <Link href="#motif" className="block text-sm hover:text-terracotta-400 transition-colors">Koleksi Motif</Link>
            <Link href="/artikel" className="block text-sm hover:text-terracotta-400 transition-colors">Artikel</Link>
            <Link href="#kontak" className="block text-sm hover:text-terracotta-400 transition-colors">Kunjungi Kami</Link>
          </nav>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Hubungi Kami</h3>
          <address className="not-italic space-y-3 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="size-5 text-terracotta-400 shrink-0 mt-0.5" />
              <span>{site.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-5 text-terracotta-400 shrink-0" />
              <a href={`https://wa.me/${site.wa.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-terracotta-400 transition-colors">
                {site.wa}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <EnvelopeSimple className="size-5 text-terracotta-400 shrink-0" />
              <a href={`mailto:${site.email}`} className="hover:text-terracotta-400 transition-colors">
                {site.email}
              </a>
            </div>
          </address>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Jam Buka</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between gap-4"><span>Senin – Jumat</span><span className="text-stone-100">08:00 – 17:00</span></li>
            <li className="flex justify-between gap-4"><span>Sabtu – Minggu</span><span className="text-stone-100">09:00 – 16:00</span></li>
            <li className="flex justify-between gap-4"><span>Hari Libur</span><span className="text-stone-100">Tutup</span></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-stone-500">
          © {new Date().getFullYear()} {site.name}. Hak cipta dilindungi.
        </p>
        <p className="text-sm text-stone-500">
          Dibangun dengan Next.js & Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
);