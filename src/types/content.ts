import type { LinkItem } from "./site";

export type SectionIntro = {
  eyebrow: string;
  title: string;
  description: string;
};

/** Each id needs an icon in components/icons/ServiceIcons.tsx. */
export type ServiceIconId = "megaphone" | "printer" | "smartphone" | "monitor";

export type Service = {
  /** URL-safe id; also the anchor on the Services page. */
  id: string;
  title: string;
  /** One line on the card front. */
  teaser: string;
  /** Short paragraph on the card back. */
  summary: string;
  highlights: string[];
  icon: ServiceIconId;
};

export type ProcessStep = {
  id: string;
  title: string;
  description: string;
};

export type Portrait = {
  /** Path under /public, e.g. "/images/fridah-kamwara.jpg". */
  src: string;
  alt: string;
};

export type Founder = {
  name: string;
  title: string;
  summary: string;
  values: string[];
  /** Optional: without it, a monogram of the initials is shown. */
  portrait?: Portrait;
};

export type HomeContent = {
  hero: {
    /** Shown before the location, e.g. "Creative agency". */
    eyebrow: string;
    lead: string;
    secondaryCta: LinkItem;
  };
  servicesIntro: SectionIntro;
  processIntro: SectionIntro;
  founderIntro: {
    eyebrow: string;
    cta: LinkItem;
  };
  closing: {
    eyebrow: string;
    title: string;
    description: string;
    whatsAppLabel: string;
    emailPrompt: string;
  };
};
