import type { Metadata } from "next";
import { Advantage } from "@/components/sections/home/Advantage";
import { Coverage } from "@/components/sections/home/Coverage";
import { Hero } from "@/components/sections/home/Hero";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { HomeFAQ } from "@/components/sections/home/HomeFAQ";
import { HomeTestimonials } from "@/components/sections/home/HomeTestimonials";
import { ParallaxCTA } from "@/components/sections/home/ParallaxCTA";
import { RateExplorer } from "@/components/sections/home/RateExplorer";
import { Ribbons } from "@/components/sections/home/Ribbons";
import { ScrollProcess } from "@/components/sections/home/ScrollProcess";
import { SeoContent } from "@/components/sections/home/SeoContent";
import { ServicesBento } from "@/components/sections/home/ServicesBento";
import { SolutionsPanels } from "@/components/sections/home/SolutionsPanels";
import { SpotlightPillars } from "@/components/sections/home/SpotlightPillars";
import { StatsBand } from "@/components/sections/home/StatsBand";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Reliable Transport & Cargo Solutions` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ribbons />
      <Manifesto />
      <ServicesBento />
      <ScrollProcess />
      <StatsBand />
      <Advantage />
      <RateExplorer />
      <SpotlightPillars />
      <SolutionsPanels />
      <ParallaxCTA />
      <SeoContent />
      <HomeTestimonials />
      <HomeFAQ />
      <Coverage />
    </>
  );
}
