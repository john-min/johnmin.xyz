// Shared content for the site and all design concepts.
// Single source of truth — concepts differ only in presentation.

import streamengine from "@/assets/projects/streamengine.jpg";
import wireframe from "@/assets/projects/wireframe.jpg";
import cardiac from "@/assets/projects/cardiac.jpg";
import synth from "@/assets/projects/synth.jpg";
import cratedig from "@/assets/projects/cratedig.jpg";
import lifebydesign from "@/assets/projects/lifebydesign.jpg";

export const profile = {
  name: "John Min",
  location: "San Francisco",
  intro:
    "product builder, GTM operator, and data scientist focused on fintech, AI, and emerging technology. my work has also spanned healthcare, media, politics, and consumer credit. based in San Francisco.",
};

export type Essay = {
  title: string;
  subtitle: string;
  date: string;
  dateISO: string;
  url: string;
};

export const essays: Essay[] = [
  {
    title: "Capital Singularity, Pt II: Great Rewiring",
    subtitle: "The infrastructure outlives the investment thesis",
    date: "December 22, 2026",
    dateISO: "2026-12-22",
    url: "https://johnmin.substack.com/p/capital-singularity-pt-ii-great-rewiring",
  },
  {
    title: "Capital Singularity, Pt I: Machine Economy",
    subtitle: "We can finance the AI boom. Can we actually build it?",
    date: "October 30, 2026",
    dateISO: "2026-10-30",
    url: "https://johnmin.substack.com/p/the-capital-singularity-part-i-one",
  },
  {
    title: "Notes from Nairobi",
    subtitle: "How Nairobi moves money and builds the show",
    date: "July 23, 2026",
    dateISO: "2026-07-23",
    url: "https://johnmin.substack.com/p/notes-from-nairobi",
  },
  {
    title: "Humans browse. Agents execute.",
    subtitle:
      "Stripe Sessions 2026: the intention economy turns on. 8 learnings, 1 string quartet",
    date: "May 8, 2026",
    dateISO: "2026-05-08",
    url: "https://johnmin.substack.com/p/my-stripe-sessions-2026-debrief",
  },
  {
    title: "From coup to co-op",
    subtitle: "The humble beginnings of Amul and India's dairy cooperative model",
    date: "November 13, 2024",
    dateISO: "2024-11-13",
    url: "https://johnmin.substack.com/p/from-coup-to-co-op",
  },
  {
    title: "Milking the future",
    subtitle: "Is Nepal ready for a dairy Renaissance?",
    date: "September 12, 2024",
    dateISO: "2024-09-12",
    url: "https://johnmin.substack.com/p/nepal-milking-the-future",
  },
];

export const substackUrl = "https://johnmin.substack.com";

export type ProjectGroup = "Financial systems" | "Music experiments";

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  status: string;
  url: string;
  group: ProjectGroup;
  image: string;
  imageAlt: string;
};

export const projectGroups: ProjectGroup[] = [
  "Financial systems",
  "Music experiments",
];

export const projectItems: ProjectItem[] = [
  {
    title: "StreamEngine",
    description:
      "Stablecoin payout orchestration, treasury operations, and reconciliation for businesses and autonomous agents.",
    tags: ["FINTECH", "OPERATIONS", "AGENTS"],
    status: "SANDBOX PROTOTYPE",
    url: "https://stream-engine-pi.vercel.app/",
    group: "Financial systems",
    image: streamengine,
    imageAlt: "StreamEngine stablecoin payout dashboard interface",
  },
  {
    title: "Wireframe",
    description:
      "A minimal consumer wallet for sending digital dollars across Base and Tempo.",
    tags: ["STABLECOINS", "WALLETS", "CONSUMER"],
    status: "LIVE PROTOTYPE",
    url: "https://wireframe-stablecoin.vercel.app/sign-in",
    group: "Financial systems",
    image: wireframe,
    imageAlt: "Wireframe consumer stablecoin wallet sign-in screen",
  },
  {
    title: "Cardiac Beats",
    description: "An EKG-inspired drum sequencer and rhythm visualizer.",
    tags: ["MUSIC", "INTERACTION"],
    status: "LIVE",
    url: "https://cardiac-beats.vercel.app/",
    group: "Music experiments",
    image: cardiac,
    imageAlt: "Cardiac Beats EKG-inspired drum sequencer interface",
  },
  {
    title: "Synth Matrix",
    description:
      "An AI guide that matches musical taste with iconic synthesizers.",
    tags: ["AI", "MUSIC"],
    status: "LIVE",
    url: "https://synth-matrix.vercel.app/",
    group: "Music experiments",
    image: synth,
    imageAlt: "Synth Matrix AI synthesizer recommendation interface",
  },
  {
    title: "Crate Dig",
    description:
      "Visual music discovery that maps a DJ's library by sound.",
    tags: ["MUSIC", "AI", "DISCOVERY"],
    status: "LIVE",
    url: "https://cratedig.forbiddenfruitsound.com/",
    group: "Music experiments",
    image: cratedig,
    imageAlt: "Crate Dig visual music discovery interface mapping a DJ library by sound",
  },
  {
    title: "Life by Design",
    description:
      "An interactive workshop for imagining possible futures and choosing what to try next.",
    tags: ["WORKSHOP", "INTERACTION", "FUTURES"],
    status: "LIVE",
    url: "https://life-by-design-pearl.vercel.app/",
    group: "Music experiments",
    image: lifebydesign,
    imageAlt: "Life by Design interactive futures workshop interface",
  },
];

export const projectsPage = {
  heading: "Projects & experiments",
  subtitle:
    "Products built around programmable money, AI, music, and interaction.",
};

export const about = {
  lines: [
    "Duke undergrad in economics, math, and public policy; Columbia grad in statistics and machine learning.",
    "Co-founded Dignifi — AI-powered reentry support for justice-impacted individuals across housing, health, and employment.",
    "By day, I explore emerging technologies powering economic automation—from stablecoin rails to payment and commerce systems built for AI. By night it's house music, tennis, and writing.",
  ],
  contactNote: "Open to conversations — ideas, collaborations, or both.",
};

export const links = [
  { label: "Substack", url: "https://johnmin.substack.com" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/johncmin" },
  { label: "X", url: "https://x.com/heyjohnmin" },
  { label: "GitHub", url: "https://github.com/john-min" },
];

export const groupedProjects = projectGroups.map((group) => ({
  group,
  items: projectItems.filter((p) => p.group === group),
}));
