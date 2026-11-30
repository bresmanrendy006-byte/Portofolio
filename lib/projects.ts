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
      "An Android mobile app design for monitoring air quality and accessing respiratory health services during haze.",
    context:
      "A project by team Awaysgreat (3 members, D3 Information Technology, Institut Teknologi Del) for the ELINATION 2026 UI/UX competition, sub-theme Future Healthy. I was the team leader.",
    stack: ["Figma", "Prototyping", "WCAG", "User research"],
    problem:
      "Air quality information is scattered across many sources, hard for ordinary people to understand, and does not tell them what to do right away. The target users are office workers, factory workers, and residents of haze-prone areas.",
    solution:
      "NapasSehat turns ISPU and PM2.5 numbers into clear categories, complete with early warnings, action recommendations, a hotspot map, and access to the nearest health facilities.",
    decisions: [
      "Used the official ISPU category colors as the main visual language instead of a free palette, because users already know this color code from official sources and understand the danger level immediately.",
      "Calculated the contrast of every text and background color pair against the WCAG standard (for example, the primary green on white at 7.49:1) so everything stays easy to read.",
      "Every category always comes with a text label and an icon, so the information does not depend on color alone and remains usable for color-blind users.",
      "Set a single reference at the start (frame size 412 × 917, terminology, and sample data), then checked the proposal, prototype, and presentation against it, because the finalists only had about five days.",
    ],
    results: [
      "3rd Place, ELINATION 2026 UI/UX Competition, DPTEI, Faculty of Engineering, UNY",
      "Completed the final proposal, prototype, and presentation in about five days",
    ],
    images: [
      {
        src: "/projects/napassehat/pengantar.webp",
        alt: "NapasSehat intro screen",
        width: 412,
        height: 917,
      },
      {
        src: "/projects/napassehat/beranda.webp",
        alt: "NapasSehat home screen showing the Unhealthy category",
        width: 413,
        height: 917,
      },
      {
        src: "/projects/napassehat/peta.webp",
        alt: "NapasSehat hotspot map",
        width: 452,
        height: 924,
      },
    ],
  },
  {
    slug: "future-evidence",
    title: "Future Evidence",
    summary:
      "An app that organizes and presents proof of achievements, making them easy to assess in competition, internship, and job selections.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    problem:
      "Achievements, certificates, and works are scattered across many places, making it hard for selectors to assess them quickly in competition, internship, or job selections.",
    solution:
      "An app that gathers proof of achievements in one place and presents them in a structured way, making the selection process easier.",
    decisions: [
      "Used Next.js so pages load fast and are easy to develop",
      "Used TypeScript to keep data structured and reduce errors",
    ],
    results: ["Under development"],
  },
];