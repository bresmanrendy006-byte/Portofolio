export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: number;
  image: string; // file in public/certs/
  credentialUrl?: string;
};

export const certificates: Certificate[] = [
  {
    id: "elination-uiux",
    title: "3rd Place, UI/UX Competition",
    issuer:
      "Elination 2026, DPTEI, Faculty of Engineering, Universitas Negeri Yogyakarta",
    year: 2026,
    image: "/certs/elination-uiux.webp",
  },
];