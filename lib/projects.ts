export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  problem: string;
  solution: string;
  decisions: string[];
  results: string[];
  context?: string;
  images?: { src: string; alt: string; width: number; height: number }[];
};

export const projects: Project[] = [
  {
    slug: "napassehat",
    title: "NapasSehat",
    summary:
      "Desain aplikasi mobile Android untuk memantau kualitas udara dan mengakses layanan kesehatan pernapasan saat kabut asap.",
    context:
      "Karya tim Awaysgreat (3 orang, D3 Teknologi Informasi, Institut Teknologi Del) untuk lomba UI/UX ELINATION 2026, sub-tema Future Healthy. Saya ketua tim.",
    stack: ["Figma", "Prototyping", "WCAG", "Riset pengguna"],
    problem:
      "Informasi kualitas udara tersebar di banyak sumber, sulit dipahami orang awam, dan tidak langsung memberi tahu apa yang harus dilakukan. Targetnya pekerja kantoran, buruh pabrik, dan warga di daerah rawan kabut asap.",
    solution:
      "NapasSehat menerjemahkan angka ISPU dan PM2,5 menjadi kategori yang jelas, lengkap dengan peringatan dini, rekomendasi tindakan, peta titik panas, dan akses ke fasilitas kesehatan terdekat.",
    decisions: [
      "Memakai warna kategori ISPU resmi sebagai bahasa visual utama, bukan palet bebas, karena pengguna sudah mengenal kode warna itu dari sumber resmi dan langsung paham tingkat bahayanya.",
      "Menghitung kontras semua pasangan warna teks dan latar dengan standar WCAG (misalnya hijau utama pada putih 7,49:1) supaya tetap mudah dibaca.",
      "Setiap kategori selalu disertai label teks dan ikon, jadi informasi tidak bergantung pada warna dan tetap bisa dipakai pengguna buta warna.",
      "Menetapkan acuan tunggal di awal (ukuran frame 412 × 917, istilah, dan data contoh) lalu mencocokkan proposal, prototype, dan presentasi terhadapnya, karena waktu finalis hanya sekitar lima hari.",
    ],
    results: [
      "Juara 3 Lomba UI/UX ELINATION 2026, DPTEI Fakultas Teknik UNY",
      "Menyelesaikan proposal final, prototype, dan presentasi dalam sekitar lima hari",
    ],
    images: [
      {
        src: "/projects/napassehat/pengantar.webp",
        alt: "Layar pengantar NapasSehat",
        width: 412,
        height: 917,
      },
      {
        src: "/projects/napassehat/beranda.webp",
        alt: "Beranda NapasSehat dengan kategori Tidak sehat",
        width: 413,
        height: 917,
      },
      {
        src: "/projects/napassehat/peta.webp",
        alt: "Peta titik panas NapasSehat",
        width: 452,
        height: 924,
      },
    ],
  },
  {
    slug: "future-evidence",
    title: "Future Evidence",
    summary:
      "Aplikasi untuk merapikan dan menyajikan bukti pencapaian, supaya mudah dinilai saat seleksi lomba, magang, dan pekerjaan.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    problem:
      "Pencapaian, sertifikat, dan karya tersebar di banyak tempat, sehingga penyeleksi sulit menilai dengan cepat saat seleksi lomba, magang, atau pekerjaan.",
    solution:
      "Aplikasi yang mengumpulkan bukti pencapaian di satu tempat dan menyajikannya secara terstruktur, sehingga proses penyeleksian jadi lebih mudah.",
    decisions: [
      "Memakai Next.js agar halaman cepat dimuat dan mudah dikembangkan",
      "Memakai TypeScript agar data terstruktur dan minim error",
    ],
    results: ["Sedang dalam pengembangan"],
  },
];