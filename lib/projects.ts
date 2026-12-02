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
    slug: "probstat-mudah",
    title: "Probstat Mudah",
    summary:
      "A web platform for high school and university students learning probability and statistics, with videos, lessons, step-by-step calculators, a question bank, simulations, and cheat sheets.",
    context:
      "A team project of 5 people. I handled all of the code, both backend and frontend, and the other 4 members created the video lessons. We built it because many students struggle with probability and statistics: finding learning materials, practicing questions, using calculators, and finding video lessons.",
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Chart.js", "KaTeX"],
    demoUrl: "https://probstat-mudah.vercel.app",
    repoUrl: "https://github.com/bresmanrendy006-byte/probstat-mudah",
    problem:
      "Many students find probability and statistics hard because finding materials, practicing questions, using calculators, and watching video lessons are spread across different places.",
    solution:
      "Probstat Mudah brings lessons, videos, calculators that show each solution step, a question bank, a glossary, simulations (coins, cards, dice), and cheat sheets into one site. Everything works without an account; signing in only saves progress.",
    decisions: [
      "Made every learning feature usable without login and used accounts only to save progress, so students can start studying immediately.",
      "Built custom confirmation and password-recovery pages (/auth/confirm, /auth/pulihkan) because Supabase email links using PKCE only work in the same browser that requested them.",
      "Added a 60-second countdown to the resend-confirmation button, because the built-in Supabase email quota is very small.",
      "Detected already-registered emails by checking for an empty identities list, because Supabase neither sends an email nor returns an error in that case.",
    ],
    results: [
      "Live and in active development, with 44 commits from me",
      "Currently used by friends and students around me who take a probability and statistics course",
    ],
    images: [
      {
        src: "/projects/probstat-mudah/beranda.webp",
        alt: "Probstat Mudah home page with an interactive dice demo and a headline about learning probability and statistics",
        width: 1200,
        height: 542,
      },
      {
        src: "/projects/probstat-mudah/kalkulator.webp",
        alt: "Probstat Mudah calculator on the Statistics tab, with panels for results, solution steps, and charts",
        width: 1200,
        height: 542,
      },
      {
        src: "/projects/probstat-mudah/materi.webp",
        alt: "Probstat Mudah lesson list grouped by topic and filterable by high school or university level",
        width: 1200,
        height: 540,
      },
    ],
  },
];