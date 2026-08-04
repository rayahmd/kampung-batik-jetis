import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kampungbatikjetis.id"),
  title: {
    default: "Kampung Batik Jetis — Warisan Batik Tulis Sidoarjo Sejak 1675",
    template: "%s | Kampung Batik Jetis",
  },
  description:
    "Pusat batik tulis tertua di Sidoarjo. Jelajahi sejarah 1675, motif khas Jetisan (Merak, Beras Utah, Kebon Banyu), dan pengalaman membatik langsung bersama pengrajin.",
  keywords: [
    "batik jetis",
    "kampung batik sidoarjo",
    "batik tulis sidoarjo",
    "wisata batik",
    "workshop batik sidoarjo",
    "motif batik jetisan",
    "sejarah batik jetis",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Kampung Batik Jetis",
    title: "Kampung Batik Jetis — Warisan Batik Tulis Sidoarjo Sejak 1675",
    description:
      "Jelajahi sejarah 1675, motif khas Jetisan, dan pengalaman membatik langsung bersama pengrajin.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: site.name,
    description: site.description,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sidoarjo",
      addressRegion: "Jawa Timur",
      postalCode: "61213",
      streetAddress: "Jl. Diponegoro, Kel. Lemahputro",
      addressCountry: "ID",
    },
    geo: { "@type": "GeoCoordinates", latitude: -7.449, longitude: 112.724 },
  };

  return (
    <html
      lang="id"
      className={`${playfair.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-800">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
