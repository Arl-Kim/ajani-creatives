import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Ajani Creatives",
  tagline: "Bold ideas, made to be seen.",
  description:
    "Ajani Creatives is a creative agency crafting promotional campaigns, print and fabric design, social media creatives and digital experiences.",
  // TODO(content): confirm the agency's location
  location: { city: "Nairobi", country: "Kenya" },
  // TODO(content): replace with the real contact details
  contact: { email: "hello@ajanicreatives.example" },
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Founder", href: "/founder" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  // TODO(content): add social profile links
  socials: [],
};
