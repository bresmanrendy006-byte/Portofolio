export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: number;
  image: string; // file di public/certs/
  credentialUrl?: string;
};

export const certificates: Certificate[] = [
  {
    id: "elination-uiux",
    title: "Juara 3 Lomba UI/UX",
    issuer:
      "Elination 2026, DPTEI Fakultas Teknik Universitas Negeri Yogyakarta",
    year: 2026,
    image: "/certs/elination-uiux.webp",
  },
];