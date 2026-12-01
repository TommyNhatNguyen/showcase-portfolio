import {
  AGRESSOV_URL,
  ANALYSIS_URL,
  DQH_URL,
  FINANCE_URL,
  PICARE_APP_URL,
  QUANG_URL,
  RUMAE_URL,
  VINTAGE_URL,
  ZINGO_APP_URL,
  ZINGO_SITE_URL,
} from "./links";

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  text?: string;
  width: number;
  height: number;
};

export type CaseLink = {
  href: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  kicker: string;
  title: string;
  accent: string;
  lead: string;
  web?: { href?: string; label?: string; shots: Shot[] };
  app?: CaseLink & { shots: Shot[] };
};

const web = (src: string, alt: string, caption: string, text: string): Shot => ({
  src,
  alt,
  caption,
  text,
  width: 2880,
  height: 1800,
});

export const CASES: CaseStudy[] = [
  {
    slug: "zingo",
    kicker: "Solo · English practice",
    title: "Zingo",
    accent: "a few minutes of speaking, every day.",
    lead: "An AI English app I shipped to the App Store in two months. Learners speak through real situations, get pronunciation feedback, and keep a streak. Flutter, Node.js, Fastify, and Python.",
    web: {
      href: ZINGO_SITE_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/zingo-web.jpg",
          "Zingo marketing site",
          "Marketing site",
          "The public site introduces the daily speaking habit and links straight to the App Store.",
        ),
      ],
    },
    app: {
      href: ZINGO_APP_URL,
      label: "View on the App Store",
      shots: [
        {
          src: "/images/zingo/01-speak.png",
          alt: "Zingo speaking practice",
          caption: "Speaking practice",
          width: 1206,
          height: 2622,
        },
        {
          src: "/images/zingo/02-dialogs.png",
          alt: "Zingo dialogue list",
          caption: "Dialogues",
          width: 1206,
          height: 2622,
        },
        {
          src: "/images/zingo/03-situations.png",
          alt: "Zingo situation lessons",
          caption: "Situations",
          width: 1206,
          height: 2622,
        },
        {
          src: "/images/zingo/04-feedback.png",
          alt: "Zingo pronunciation feedback",
          caption: "Feedback",
          width: 1206,
          height: 2622,
        },
      ],
    },
  },
  {
    slug: "picare",
    kicker: "Pitek · Building management",
    title: "PiCare",
    accent: "for the building team and the resident.",
    lead: "The platform I build at Pitek. The web app is how building teams run projects and operations. The iOS app is what residents use for their home, services, and payments. Next.js, TypeScript, Tailwind CSS, and Firebase.",
    web: {
      shots: [
        {
          src: "/images/picare/web-projects.png",
          alt: "PiCare project list on desktop",
          caption: "Project list",
          text: "Every building on the platform, with staff count and status, in one table.",
          width: 1164,
          height: 924,
        },
        {
          src: "/images/picare/web-project.png",
          alt: "PiCare project profile for Picity Sky Park",
          caption: "Project profile",
          text: "Address, status, and the management board for one building.",
          width: 1479,
          height: 924,
        },
        {
          src: "/images/picare/web-units.png",
          alt: "PiCare apartment list",
          caption: "Apartments",
          text: "Units by type, with area, handover date, and how many residents live there.",
          width: 1479,
          height: 924,
        },
        {
          src: "/images/picare/web-org.png",
          alt: "PiCare organization chart",
          caption: "Organization chart",
          text: "Departments and roles for a building, from the management board down to each team.",
          width: 1479,
          height: 924,
        },
        {
          src: "/images/picare/web-shifts.png",
          alt: "PiCare weekly shift calendar on desktop",
          caption: "Shift calendar",
          text: "A week view for cleaning, engineering, and security shifts.",
          width: 1164,
          height: 924,
        },
      ],
    },
    app: {
      href: PICARE_APP_URL,
      label: "View on the App Store",
      shots: [
        {
          src: "/images/picare/app-1.png",
          alt: "PiCare resident home on the App Store",
          caption: "Resident home",
          width: 1242,
          height: 2688,
        },
        {
          src: "/images/picare/app-2.png",
          alt: "PiCare resident card on the App Store",
          caption: "Resident card",
          width: 1242,
          height: 2688,
        },
        {
          src: "/images/picare/app-3.png",
          alt: "PiCare amenity booking on the App Store",
          caption: "Book an amenity",
          width: 1242,
          height: 2688,
        },
        {
          src: "/images/picare/app-4.png",
          alt: "PiCare service fees on the App Store",
          caption: "Service fees",
          width: 1242,
          height: 2688,
        },
      ],
    },
  },
  {
    slug: "dqh",
    kicker: "Client project",
    title: "DQH Architects",
    accent: "a studio site with a CMS behind it.",
    lead: "The public site for DQH Architects. Swiss-inspired layout, project stories, and content managed in Strapi. Next.js, TypeScript, and SCSS.",
    web: {
      href: DQH_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/dqh.jpg",
          "DQH Architects homepage",
          "Homepage",
          "The studio introduction, with the current house and interior projects up front.",
        ),
      ],
    },
  },
  {
    slug: "quang",
    kicker: "Portfolio",
    title: "Quang's Portfolio",
    accent: "a site for a product designer.",
    lead: "A portfolio for Quang Nguyen. Next.js, TypeScript, and Tailwind CSS.",
    web: {
      href: QUANG_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/quang.jpg",
          "Quang Nguyen portfolio work page",
          "Selected work",
          "The work index, with each project as a full-width color band.",
        ),
      ],
    },
  },
  {
    slug: "rumae",
    kicker: "Concept",
    title: "RUMAÉ",
    accent: "a serviced-room concept.",
    lead: "An architecture concept site for a serviced-room brand. Next.js and GSAP carry the motion.",
    web: {
      href: RUMAE_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/rumae.jpg",
          "RUMAÉ homepage",
          "Opening scene",
          "The first view after the intro, set in the living room of the concept room.",
        ),
      ],
    },
  },
  {
    slug: "agressov",
    kicker: "Concept",
    title: "AGRESSOV",
    accent: "a dark, grid-led architecture site.",
    lead: "A second architecture concept, this one on a dark grid. Next.js and GSAP.",
    web: {
      href: AGRESSOV_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/agressov.jpg",
          "AGRESSOV homepage",
          "Homepage",
          "A full-bleed night city, with the booking action set against it.",
        ),
        web(
          "/images/cases/agressov-2.jpg",
          "AGRESSOV property details",
          "A residence",
          "Property facts sit beside a photo of the interior.",
        ),
      ],
    },
  },
  {
    slug: "vintage-car",
    kicker: "Concept",
    title: "Vintage Car",
    accent: "a horizontal drive through the classics.",
    lead: "A landing page that moves sideways through classic cars. Next.js and GSAP.",
    web: {
      href: VINTAGE_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/vintage.jpg",
          "Vintage Car homepage",
          "First car",
          "Each car gets the full viewport, with the story on the left and the photograph on the right.",
        ),
      ],
    },
  },
  {
    slug: "finance-flow",
    kicker: "Concept",
    title: "Finance Flow",
    accent: "a quiet landing page for a trading app.",
    lead: "A digital-asset landing page with a small amount of motion. HTML, CSS, and JavaScript.",
    web: {
      href: FINANCE_URL,
      label: "Visit website",
      shots: [
        web(
          "/images/cases/finance.jpg",
          "Finance Flow homepage",
          "Homepage",
          "The opening claim, with the globe carrying the rest of the frame.",
        ),
        web(
          "/images/cases/finance-2.jpg",
          "Finance Flow feature section",
          "Features",
          "Send, receive, and charts, set out as two cards under the logo row.",
        ),
      ],
    },
  },
  {
    slug: "ad-analysis",
    kicker: "Data analysis",
    title: "Advertisement conversion",
    accent: "where a banner should sit.",
    lead: "An analysis of an online sports store: which banner, on which part of the page, for which shopper, is most likely to convert.",
    web: {
      href: ANALYSIS_URL,
      label: "View repository",
      shots: [
        web(
          "/images/cases/analysis.jpg",
          "Advertisement conversion analysis on GitHub",
          "The study",
          "Context, business goal, and the notebook that works through the banner placements.",
        ),
      ],
    },
  },
];

export function getCase(slug: string) {
  return CASES.find((item) => item.slug === slug);
}
