import type { Service } from "@/types/content";

// TODO(content): Fridah to confirm every service and highlight below.
export const services: Service[] = [
  {
    id: "promotional-campaigns",
    title: "Promotional Campaigns",
    teaser:
      "Ideas that make launches, offers and events impossible to scroll past.",
    summary:
      "We build a campaign around one sharp idea and carry it across every touchpoint, so your promotion looks, sounds and feels like a single bold story.",
    highlights: [
      "Campaign concepts and creative direction",
      "Launch, event and seasonal promotions",
      "Posters, banners, flyers and digital assets",
    ],
    icon: "megaphone",
  },
  {
    id: "print-design",
    title: "Print Design",
    teaser: "Fabric and paper designs made to be held, worn and remembered.",
    summary:
      "From printed fabric patterns to brochures and posters, we design print that looks sharp, reproduces accurately and arrives ready for the press.",
    highlights: [
      "Fabric and textile prints",
      "Brochures, posters, flyers and stationery",
      "Print-ready files, checked for accuracy",
    ],
    icon: "printer",
  },
  {
    id: "social-media-creatives",
    title: "Social Media Creatives",
    teaser: "Scroll-stopping visuals made for the feed.",
    summary:
      "Posts, carousels and stories designed to earn attention, spark conversation and keep your brand consistent on every platform.",
    highlights: [
      "Posts, carousels and stories",
      "Campaign and event visuals",
      "Consistent looks across platforms",
    ],
    icon: "smartphone",
  },
  {
    id: "digital-experiences",
    title: "Digital Experiences",
    teaser: "Intuitive websites and interfaces people enjoy using.",
    summary:
      "We design digital experiences that are simple to navigate, quick to understand and unmistakably yours, from landing pages to full websites.",
    highlights: [
      "Website and landing page design",
      "Clear, intuitive user journeys",
      "Responsive on every screen",
    ],
    icon: "monitor",
  },
];
