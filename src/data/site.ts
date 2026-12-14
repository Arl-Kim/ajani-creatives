import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Ajani Creatives",
  tagline: "Bold ideas, made to be seen.",
  description:
    "Ajani Creatives is a Nairobi-led creative agency crafting promotional campaigns, print and fabric design, social media creatives and digital experiences.",
  location: { city: "Nairobi", country: "Kenya", remote: true },
  contact: {
    email: "info@ajanicreatives.com",
    phone: { display: "0746 662 192", e164: "+254746662192" },
  },
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Founder", href: "/founder" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  // TODO(content): profiles are not live yet; remove any platform not created.
  social: {
    handle: "ajanicreatives",
    platforms: [
      { label: "Instagram", urlTemplate: "https://www.instagram.com/{handle}" },
      { label: "Facebook", urlTemplate: "https://www.facebook.com/{handle}" },
      {
        label: "LinkedIn",
        urlTemplate: "https://www.linkedin.com/company/{handle}",
      },
      { label: "TikTok", urlTemplate: "https://www.tiktok.com/@{handle}" },
      { label: "YouTube", urlTemplate: "https://www.youtube.com/@{handle}" },
      { label: "X", urlTemplate: "https://x.com/{handle}" },
    ],
  },
};
