/** A labelled link, used for navigation and the footer credit. */
export type LinkItem = {
  label: string;
  href: string;
};

export type Location = {
  city: string;
  country: string;
  /** True while the agency has no physical office. */
  remote: boolean;
};

export type PhoneNumber = {
  /** How the number is shown to people, e.g. "0746 662 192". */
  display: string;
  /** International format, used to build tel: and WhatsApp links. */
  e164: string;
};

export type ContactInfo = {
  email: string;
  phone: PhoneNumber;
};

/**
 * Supported social platforms. Each id needs an icon in
 * components/icons/SocialIcons.tsx; TypeScript enforces this.
 */
export type SocialPlatformId =
  | "facebook"
  | "instagram"
  | "linkedin"
  | "tiktok"
  | "youtube"
  | "x";

export type SocialPlatform = {
  id: SocialPlatformId;
  label: string;
  /** Profile URL containing a {handle} placeholder. */
  urlTemplate: string;
  /** Set only when this platform's username differs from the shared handle. */
  handle?: string;
};

export type SocialProfiles = {
  /** Shared username, without the leading @. */
  handle: string;
  platforms: SocialPlatform[];
};

/** A social platform with its resolved profile URL. */
export type SocialLink = LinkItem & { id: SocialPlatformId };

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
  /** The main call to action shown in the header. */
  cta: LinkItem;
  social: SocialProfiles;
  /** Credit shown in the footer ("Powered By ..."). */
  developer: LinkItem;
};
