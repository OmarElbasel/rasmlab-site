/**
 * Portfolio. Screenshots live in /public/work: a 16:10 desktop capture and a
 * full-length mobile capture that scrolls inside the phone mockup.
 */
export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  services: string[];
  summary: string;
  /** Leave out until the site is public: the card then reads "Launching soon". */
  url?: string;
  shots: {
    /** 16:10 desktop screenshot, e.g. "/work/project-desktop.jpg". */
    desktop: string;
    /** Full-page mobile screenshot (600px wide). */
    mobile: string;
    mobileHeight: number;
  };
  /** Stage background, glow and wordmark colours for the showcase. */
  theme: {
    bg: string;
    glow: [string, string];
    ink: string;
    wordmarkClass: string;
  };
};

export const projects: Project[] = [
  {
    slug: "kkaiio",
    title: "KKAIIO",
    client: "KKAIIO",
    year: "2026",
    services: ["E-commerce", "Web Design", "Development"],
    summary:
      "Heard differently, seen differently. A streetwear store for a Cairo label's first drop: a hero that lets the clothes go first, a lookbook you can shop from, and a bag that counts down to free shipping.",
    // No url yet: the store is still behind a password. Add https://kkaiio.com/ at launch.
    shots: { desktop: "/work/kkaiio-desktop.jpg", mobile: "/work/kkaiio-mobile.jpg", mobileHeight: 4820 },
    theme: {
      bg: "#10120c",
      glow: ["#aad04d", "#5f7d1c"],
      ink: "#f1f5e6",
      wordmarkClass: "font-extrabold uppercase tracking-[-0.05em]",
    },
  },
  {
    slug: "oddestate",
    title: "ODDESTATE",
    client: "ODDESTATE",
    year: "2026",
    services: ["Web Development", "Email"],
    summary:
      "Streetwear for the odd ones, made easier to shop. We added an Arabic store that reads right to left, a shop-by-collection homepage, matching sets placed side by side and a Winter 26/27 email campaign.",
    url: "https://oddestate.com/",
    shots: { desktop: "/work/oddestate-desktop.jpg", mobile: "/work/oddestate-mobile.jpg", mobileHeight: 6874 },
    theme: {
      bg: "#dfe8ec",
      glow: ["#8fb9ca", "#4d5f68"],
      ink: "#0e1214",
      wordmarkClass: "font-bold uppercase tracking-[-0.05em]",
    },
  },
  {
    slug: "cielo-denim",
    title: "Cielo Denim",
    client: "Cielo Denim",
    year: "2026",
    services: ["Web Development"],
    summary:
      "A denim label with a varsity streak. Shop-by-fit navigation, shoppable lookbooks and worldwide shipping, wrapped in bold red and white that carries the badge logo across every page.",
    url: "https://www.cielodenim.com/",
    shots: { desktop: "/work/cielo-desktop.jpg", mobile: "/work/cielo-mobile.jpg", mobileHeight: 8727 },
    theme: {
      bg: "#f8efef",
      glow: ["#e2313a", "#f3b8bf"],
      ink: "#2b1418",
      wordmarkClass: "font-bold uppercase tracking-[-0.04em]",
    },
  },
  {
    slug: "area-code",
    title: "Area Code",
    client: "Area Code",
    year: "2026",
    services: ["E-commerce", "Web Design", "Development"],
    summary:
      "A storefront for a casual-wear label. Editorial imagery, drop-based collections and a checkout that rewards Visa and Apple Pay, all in a soft monochrome built to let the product speak.",
    url: "https://areacodeeg.com/",
    shots: { desktop: "/work/areacode-desktop.jpg", mobile: "/work/areacode-mobile.jpg", mobileHeight: 9164 },
    theme: {
      bg: "#efe6df",
      glow: ["#e9b7b0", "#2f4fd1"],
      ink: "#1a1716",
      wordmarkClass: "serif",
    },
  },
  {
    slug: "qdr",
    title: "QDR",
    client: "QDR Studios",
    year: "2026",
    services: ["E-commerce", "Web Design", "Development"],
    summary:
      "Premium streetwear, dark and loud. A limited-drop store built around one line: wear your journey. Heavy type, gritty lookbooks and a quick-view flow made for moving fast before the run sells out.",
    url: "https://www.qdrstudios.com/",
    shots: { desktop: "/work/qdr-desktop.jpg", mobile: "/work/qdr-mobile.jpg", mobileHeight: 7850 },
    theme: {
      bg: "#0e0d0c",
      glow: ["#ff6a2b", "#e9c93c"],
      ink: "#f5f1e8",
      wordmarkClass: "font-extrabold italic tracking-[-0.06em]",
    },
  },
];
