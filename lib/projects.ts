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