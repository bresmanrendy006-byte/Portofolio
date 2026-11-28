export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "proyek-pertama",
    title: "Nama Proyek Pertama",
    summary: "Satu-dua kalimat tentang masalah yang dipecahkan.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/username/repo",
  },
];