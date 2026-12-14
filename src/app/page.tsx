import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Marquee } from "@/components/ui/Marquee";
import { homeContent } from "@/data/home";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const { location, tagline, cta } = siteConfig;
  const { hero, servicesIntro } = homeContent;

  return (
    <>
      <Hero
        eyebrow={`${hero.eyebrow} · ${location.city}, ${location.country}`}
        title={tagline}
        lead={hero.lead}
        primaryCta={cta}
        secondaryCta={hero.secondaryCta}
      />
      <Marquee items={services.map((service) => service.title)} />
      <ServicesOverview intro={servicesIntro} services={services} />
    </>
  );
}
