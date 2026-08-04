"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CaretDown, List, X } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#motif", label: "Motif" },
  { href: "/artikel", label: "Artikel" },
  { href: "#kontak", label: "Kontak" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all border-b ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-stone-200"
          : "bg-white/40 backdrop-blur-sm border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="size-9 rounded-md bg-terracotta-600 text-white flex items-center justify-center font-display font-bold text-lg">
            J
         </span>
          <span className="font-display text-lg font-semibold text-stone-900 hidden sm:inline">
            {site.name}
         </span>
       </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-stone-700 hover:text-terracotta-600 transition-colors"
            >
              {l.label}
           </Link>
          ))}
       </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            size="sm"
            variant="primary"
            onClick={() => window.open(`https://wa.me/${site.wa.replace(/\D/g, "")}`, "_blank")}
          >
            <CaretDown weight="bold" className="size-4 -rotate-90" />
            Reservasi
         </Button>
       </div>

        <button
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="md:hidden size-9 inline-flex items-center justify-center rounded-md text-stone-700 hover:bg-stone-100"
        >
          {open ? <X className="size-5" /> : <List className="size-5" />}
       </button>
     </div>

      {open && (
        <div className="md:hidden border-t border-stone-200 bg-white">
          <nav className="px-4 py-4 flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-stone-700 hover:text-terracotta-600"
                onClick={() => setOpen(false)}
              >
                {l.label}
             </Link>
            ))}
            <Button size="sm" className="mt-2">
              Reservasi
           </Button>
         </nav>
       </div>
      )}
   </header>
  );
};
