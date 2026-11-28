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
};

export const projects: Project[] = [
  {
    slug: "proyek-pertama",
    title: "Nama Proyek Pertama",
    summary: "Satu-dua kalimat tentang masalah yang dipecahkan.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/bresmanrendy006-byte/repo",
    problem: "Jelaskan masalah atau kebutuhan yang mau dipecahkan.",
    solution: "Jelaskan pendekatan dan solusi yang kamu bangun.",
    decisions: [
      "Kenapa memilih PostgreSQL dibanding alternatif lain",
      "Bagaimana kamu menangani performa atau skalabilitas",
    ],
    results: [
      "Waktu muat turun dari 4 detik menjadi 1 detik",
      "Dipakai oleh 200 pengguna aktif",
    ],
  },
];