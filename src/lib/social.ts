import type { SocialLink, SocialProfiles } from "@/types/site";

/**
 * Builds each platform's profile link from the shared handle,
 * unless that platform defines its own handle.
 */
export function resolveSocialLinks({
  handle,
  platforms,
}: SocialProfiles): SocialLink[] {
  return platforms.map((platform) => ({
    id: platform.id,
    label: platform.label,
    href: platform.urlTemplate.replace(
      "{handle}",
      encodeURIComponent(platform.handle ?? handle),
    ),
  }));
}
