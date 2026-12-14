/** A labelled link, used for navigation and social profiles. */
export type LinkItem = {
  label: string;
  href: string;
};

export type Location = {
  city: string;
  country: string;
};

export type ContactInfo = {
  email: string;
  phone?: string;
};

/** Sitewide facts shared by the header, footer, metadata and contact page. */
export type SiteConfig = {
  name: string;
  tagline: string;
  /** Default meta description (aim for 150–160 characters). */
  description: string;
  location: Location;
  contact: ContactInfo;
  /** Primary navigation, in display order. */
  nav: LinkItem[];
  /** The main call to action shown in the header and page footers. */
  cta: LinkItem;
  socials: LinkItem[];
};
