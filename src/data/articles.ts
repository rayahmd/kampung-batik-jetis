export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "sejarah-kampung-batik-jetis-1675",
    title: "Sejarah Kampung Batik Jetis: Pusat Kerajinan Tertua Sejak 1675",
    excerpt:
      "Menelusuri jejak Mbah Mulyadi yang membawa tradisi batik tulis ke Jetis Sidoarjo pada abad ke-17.",
    date: "4 Agustus 2026",
    category: "Sejarah & Budaya",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    content: `
Kampung Batik Jetis di Sidoarjo menyimpan sejarah panjang yang berakar sejak tahun 1675. Dipelopori oleh Mbah Mulyadi — keturunan dari Kerajaan Kediri — kawasan ini berkembang menjadi pusat sentra pengrajin batik tulis tradisional.

### Karakteristik Warna "Abangan"
Salah satu ciri khas utama batik Jetis adalah dominasi warna merah menyala atau yang dikenal sebagai warna "Abangan". Warna ini melambangkan keberanian, semangat hidup masyarakat pesisiran, serta identitas kuat kebudayaan lokal Sidoarjo.

### Motif Ikonik Jetisan
Selain warna khas, motif-motif yang lahir dari tangan pengrajin Jetis sangat terinspirasi oleh alam dan fauna sekitar:
1. **Burung Merak**: Simbol keindahan dan kemegahan.
2. **Beras Utah**: Melambangkan rezeki yang melimpah dan kemakmuran.
3. **Kebon Banyu**: Perpaduan elemen air dan flora khas delta sungai Brantas.

### Pelestarian Warisan Budaya
Hingga saat ini, puluhan keluarga di Kampung Batik Jetis masih mempertahankan metode pembuatan tradisional menggunakan canting, malam (lilin batik), dan pewarnaan teliti. Kunjungan wisata edukasi terbuka bagi siapa saja yang ingin belajar langsung memegang canting.
    `.trim(),
  },
  {
    slug: "mengenal-motif-merak-dan-beras-utah",
    title: "Mengenal Makna Filosofis Motif Merak dan Beras Utah khas Jetis",
    excerpt:
      "Setiap goresan malam pada kain batik Jetis menyimpan doa dan filosofi mendalam dari leluhur Sidoarjo.",
    date: "2 Agustus 2026",
    category: "Edukasi Motif",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    content: `
Batik bukan sekadar busana, melainkan lembaran kain yang mencatat filosofi kehidupan. Di Kampung Batik Jetis Sidoarjo, dua motif yang paling melegenda adalah **Merak** dan **Beras Utah**.

### Filosofi Motif Beras Utah
"Beras utah" dalam bahasa Jawa berarti beras yang tumpah. Motif ini digambarkan dengan bintik-bintik atau sebaran biji padi yang melambangkan kemakmuran tanpa batas, hasil panen yang berlimpah, serta rasa syukur masyarakat agraris dan pesisir Sidoarjo.

### Filosofi Motif Merak
Burung Merak dalam tradisi Jetisan digambarkan dengan ekor megah membentang. Ini melambangkan kewibawaan, keanggunan, dan martabat pemakainya. Perpaduan motif merak dengan latar warna abangan memberikan kesan mewah sekaligus berani.
    `.trim(),
  },
  {
    slug: "panduan-wisata-edukasi-membatik-di-sidoarjo",
    title: "Panduan Lengkap Wisata Edukasi Membatik untuk Sekolah & Keluarga",
    excerpt:
      "Nikmati pengalaman interaktif menyusuri gang bersejarah dan belajar mencanting langsung dari master pengrajin.",
    date: "1 Agustus 2026",
    category: "Tips Wisata",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    content: `
Berkunjung ke Kampung Batik Jetis memberikan pengalaman wisata edukasi yang berbeda dari destinasi biasa. Terletak strategis di pusat kota Sidoarjo (dekat Alun-alun dan Stasiun), kampung ini sangat mudah diakses.

### Apa yang Bisa Dilakukan di Sini?
- **Tour Gang Bersejarah**: Menyusuri showroom rumahan milik warga pengrajin.
- **Workshop Canting**: Belajar mencairkan malam di wajan kecil dan menorehkannya ke atas kain putih.
- **Belanja Langsung**: Membeli kain batik tulis asli langsung dari tangan pertama dengan harga terbaik.

### Tips Berkunjung
1. Datang pada pagi hari (09.00 - 11.00 WIB) untuk suasana yang lebih tenang.
2. Lakukan reservasi terlebih dahulu jika datang bersama rombongan sekolah.
3. Siapkan kamera untuk mengabadikan arsitektur dan proses pembuatan batik.
    `.trim(),
  },
];
