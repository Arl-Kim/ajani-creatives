import { ClosingCta } from "@/components/sections/ClosingCta";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { Hero } from "@/components/sections/Hero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Marquee } from "@/components/ui/Marquee";
import { founder } from "@/data/founder";
import { homeContent } from "@/data/home";
import { processSteps } from "@/data/process";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { whatsAppHref } from "@/lib/contact";

export default function HomePage() {
  const { location, tagline, cta, contact } = siteConfig;
  const { hero, servicesIntro, processIntro, founderIntro, closing } =
    homeContent;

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
      <ProcessSection intro={processIntro} steps={processSteps} />
      <FounderSpotlight
        founder={founder}
        eyebrow={founderIntro.eyebrow}
        cta={founderIntro.cta}
      />
      <ClosingCta
        eyebrow={closing.eyebrow}
        title={closing.title}
        description={closing.description}
        primaryCta={cta}
        secondaryCta={{
          label: closing.whatsAppLabel,
          href: whatsAppHref(contact.phone.e164),
        }}
        emailPrompt={closing.emailPrompt}
        email={contact.email}
      />
    </>
  );
}
