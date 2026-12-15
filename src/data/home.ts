import type { HomeContent } from "@/types/content";

// TODO(content): Fridah to review all Home page copy.
export const homeContent: HomeContent = {
  hero: {
    eyebrow: "Creative agency",
    lead: "We turn ideas into visuals people actually stop scrolling for: promotional campaigns, print and fabric design, social media creatives and digital experiences, made with speed and precision.",
    secondaryCta: { label: "See what we do", href: "#services" },
  },
  servicesIntro: {
    eyebrow: "What we are good at",
    title: "Creative that works as hard as it looks.",
    description:
      "Four specialties, one standard: bold ideas, delivered with speed and accuracy.",
  },
  processIntro: {
    eyebrow: "How we work",
    title: "From first idea to finished work, fast.",
    description:
      "A simple four-step process that keeps ideas sharp, timelines tight and results accurate.",
  },
  founderIntro: {
    eyebrow: "Meet the founder",
    cta: { label: "Read Fridah's story", href: "/founder" },
  },
  closing: {
    eyebrow: "Say hello",
    title: "Have an idea that deserves to be seen?",
    description:
      "Tell us what you are building and we will help you turn it into work people remember.",
    whatsAppLabel: "Chat on WhatsApp",
    emailPrompt: "Prefer email?",
  },
};
