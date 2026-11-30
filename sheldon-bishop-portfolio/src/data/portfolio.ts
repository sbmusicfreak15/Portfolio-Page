import projectOnboardingImg from "@/assets/project-onboarding.jpg";
import projectTransitImg from "@/assets/project-transit.jpg";
import projectCheckoutImg from "@/assets/project-checkout.jpg";

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  scope: string;
  highlights: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "site" | "deck";
}

export interface ProjectItem {
  id: string;
  title: string;
  meta: string;
  role: string;
  impact: string;
  summary: string;
  image: string;
  imageAlt: string;
  problem: string;
  discovery: string;
  solution: string;
  outcome: string;
  links?: ProjectLink[];
}

export const PROFILE = {
  name: "Sheldon Bishop",
  eyebrow: "Aspiring Product Manager",
  headline: "Bridging operations leadership and technology to ship user-centered products.",
  intro:
    "10+ years of business and lending operations leadership paired with Management Information Systems, Computer Science, SQL, and Python.",
  resumeHref: "/downloads/sheldon-bishop-resume.pdf",
  resumeFileName: "Sheldon-Bishop-Resume.pdf",
  email: "sbishop0930@gmail.com",
  linkedin: "https://www.linkedin.com/in/sheldon-bishop/",
  location: "San Jose, CA",
  metrics: [
    { value: "10+ yrs", label: "Business & operations leadership" },
    { value: "1st Place", label: "SJSU SpartHacks 2026 winner" },
    { value: "3.96 GPA", label: "Business Admin · MIS & CS track" },
  ],
};

export const UNIVERSE_PITCH_DECK = {
  title: "UniVerse Pitch — Ruby Red",
  pageCount: 10,
  imageDirectory: "/images/universe-pitch",
  pdfHref: "/downloads/universe-pitch-ruby-red.pdf",
  pdfFileName: "UniVerse-Pitch-Ruby-Red.pdf",
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sea-west-fcu",
    period: "AUG 2019 — PRESENT",
    company: "Sea West FCU · Oakland, CA",
    role: "Lending Production Manager",
    scope:
      "Direct report to the CEO leading high-volume credit lending, product rollouts, and cross-functional initiatives with Operations, Marketing, and IT.",
    highlights: [
      "Spearheaded new financial products and programs, including a credit card conversion and multiple organization-affiliated credit cards.",
      "Prepared executive and board due diligence packages covering financials, partner integrations, and SOC 2 Type II compliance documentation.",
      "Built strategic partnerships across vendors, CUDL, Correspondent Investors, and Brokerage Firms while maintaining risk and compliance standards.",
    ],
  },
  {
    id: "sjsu-mis",
    period: "JUL 2026 — MAY 2028",
    company: "San José State University",
    role: "B.S. Business Administration, Management Information Systems",
    scope:
      "Applying information systems, data analysis, and product strategy training alongside a decade of operational management.",
    highlights: [
      "Won 1st Place at SJSU SpartHacks 2026 by developing UniVerse, a survey-informed campus navigation prototype focused on accessibility.",
      "Combining customer discovery, cross-functional execution, SQL, and Python to build user-centered software.",
    ],
  },
  {
    id: "dvc-cs-bus",
    period: "JUL 2023 — MAY 2027",
    company: "Diablo Valley College",
    role: "A.S. Computer Science & A.S. Business Administration",
    scope: "Dual technical and business foundation supporting data-driven product decisions.",
    highlights: [
      "Graduated with an A.S. in Business Administration (3.96 GPA, May 2026).",
      "Completing an A.S. in Computer Science (expected May 2027) with coursework in programming, SQL, and Python.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "universe-sparthacks",
    title: "UniVerse Campus Navigation",
    meta: "OCT 2026 · SJSU SPARTHACKS",
    role: "Hackathon Team Lead",
    impact: "1st Place · SJSU SpartHacks 2026",
    summary:
      "Built an accessible campus navigation prototype informed directly by student surveys identifying real wayfinding barriers.",
    image: projectTransitImg,
    imageAlt: "Brushed steel concourse with a crisp cyan directional path",
    problem:
      "Students navigating campus face fragmented route information and accessibility obstacles that standard map apps overlook.",
    discovery:
      "Surveyed students to pinpoint the highest-friction accessibility and navigation challenges across campus pathways and buildings.",
    solution:
      "Translated survey findings into UniVerse, a focused navigation prototype highlighting accessible routes and clear campus wayfinding.",
    outcome:
      "Earned 1st Place overall at SJSU SpartHacks 2026 for pairing grounded user research with a practical, user-centered prototype.",
    links: [
      { label: "Live site", href: "https://universe-vercel-delta.vercel.app/", kind: "site" },
      {
        label: "Pitch deck",
        href: "/projects/universe-pitch",
        kind: "deck",
      },
    ],
  },
  {
    id: "credit-card-conversion",
    title: "Credit Card Conversion & Programs",
    meta: "SEA WEST FCU · FINTECH PRODUCT LAUNCH",
    role: "Lending Production Manager",
    impact: "Full conversion & co-branded rollouts",
    summary:
      "Spearheaded a credit card conversion and multiple organization-affiliated credit card launches across Operations, Marketing, and IT.",
    image: projectCheckoutImg,
    imageAlt: "Matte slate geometric hardware object beside cobalt refractive prisms",
    problem:
      "Modernizing card offerings and launching affiliated card programs required coordinating compliance, technical systems, and member readiness without disrupting lending volume.",
    discovery:
      "Aligned Operations, Marketing, IT, and executive stakeholders early to surface operational bottlenecks, risk constraints, and member needs.",
    solution:
      "Directed cross-functional rollout milestones, vendor coordination, and operational process updates from planning through launch.",
    outcome:
      "Delivered the credit card conversion and multiple organization-affiliated credit card products on target while upholding risk and compliance standards.",
  },
  {
    id: "vendor-due-diligence",
    title: "Partner Integration & Due Diligence",
    meta: "SEA WEST FCU · SYSTEMS & COMPLIANCE",
    role: "Lending Production Manager",
    impact: "C-Suite & Board decision framework",
    summary:
      "Structured executive due diligence packages uniting financials, partner integrations, and SOC 2 Type II compliance across key lending vendors.",
    image: projectOnboardingImg,
    imageAlt: "Layered frosted glass architectural blocks lit with cobalt edge refraction",
    problem:
      "Onboarding strategic financial partners—including CUDL, Correspondent Investors, and Brokerage Firms—demanded consistent evaluation across technical and compliance dimensions.",
    discovery:
      "Worked directly with the CEO, IT, and partner teams to assess integration complexity, financial impact, and security controls.",
    solution:
      "Built comprehensive due diligence packages combining financial analysis, partner integration plans, and SOC 2 Type II compliance reviews.",
    outcome:
      "Enabled informed senior management and board approvals while strengthening long-term vendor and industry partnerships.",
  },
];