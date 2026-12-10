"use client";

import { HeroSection } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { AboutSection } from "@/components/sections/about";
import { ServicesSection } from "@/components/sections/services";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { TeamSection } from "@/components/sections/team";
import { CtaBannerSection } from "@/components/sections/cta-banner";
import { ProjectsSection } from "@/components/sections/projects";
import { MetricsSection } from "@/components/sections/metrics";
import { PricingSection } from "@/components/sections/pricing";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { BlogSection } from "@/components/sections/blog";
import { NewsletterSection } from "@/components/sections/newsletter";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen">
      <HeroSection />
      <div className="max-w-[1140px] mx-auto px-6">
        <StatsSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <TeamSection />
        <CtaBannerSection />
        <ProjectsSection />
        <MetricsSection />
        <PricingSection />
        <TestimonialsSection />
        <BlogSection />
        <NewsletterSection />
        <Footer />
      </div>
    </main>
  );
}
