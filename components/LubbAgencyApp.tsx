'use client';

import React, { useState } from 'react';
import type { ServiceCategory } from '@/lib/lubb-data';
import { CustomCursor } from './CustomCursor';
import { JourneyProgressRail } from './JourneyProgressRail';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { ClientTrustStrip } from './ClientTrustStrip';
import { IntroductionSection } from './IntroductionSection';
import { ServicesSection } from './ServicesSection';
import { PortfolioSection } from './PortfolioSection';
import { AIAutomationSection } from './AIAutomationSection';
import { WhyLubbSection } from './WhyLubbSection';
import { ProcessSection } from './ProcessSection';
import { TechStackSection } from './TechStackSection';
import { TestimonialsSection } from './TestimonialsSection';
import { InsightsSection } from './InsightsSection';
import { ContactAndCtaSection } from './ContactAndCtaSection';
import { Footer } from './Footer';
import { ServiceDetailDrawer } from './ServiceDetailDrawer';

export function LubbAgencyApp() {
  const [selectedService, setSelectedService] = useState<ServiceCategory | null>(null);
  const [inquiryService, setInquiryService] = useState<string>('Full Digital Ecosystem');

  const navigateToProjectInquiry = (serviceContext?: string) => {
    if (serviceContext) {
      setInquiryService(serviceContext);
    }
    const formEl = document.getElementById('project-inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#101111] text-[#E6E2DA]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55] lubb-noise-overlay opacity-70"
      />
      <CustomCursor />
      <JourneyProgressRail />
      <Navbar onStartProject={() => navigateToProjectInquiry('Full Digital Ecosystem')} />

      <main>
        <HeroSection
          onStartProject={() => navigateToProjectInquiry('Full Digital Ecosystem')}
        />
        <ClientTrustStrip />
        <IntroductionSection />
        <ServicesSection onSelectService={setSelectedService} />
        <PortfolioSection
          onDiscussProject={(discipline) =>
            navigateToProjectInquiry(
              discipline === 'AI & Automation'
                ? 'AI & Automation'
                : discipline === 'Brand & Commerce'
                  ? 'Design & Branding'
                  : 'Web & Development'
            )
          }
        />
        <AIAutomationSection
          onExploreAI={() => navigateToProjectInquiry('AI & Automation')}
        />
        <WhyLubbSection />
        <ProcessSection />
        <TechStackSection />
        <TestimonialsSection />
        <InsightsSection />
        <ContactAndCtaSection
          selectedService={inquiryService}
          onServiceChange={setInquiryService}
        />
      </main>

      <Footer onSelectService={setSelectedService} />

      <ServiceDetailDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onStartProject={(serviceTitle) => navigateToProjectInquiry(serviceTitle)}
      />
    </div>
  );
}
