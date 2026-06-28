// AUTO-GENERATED shell by per-section-migrate.
// Section bodies live in ./<PageBase>/sections/<X>.tsx. Edit the section
// files directly. Non-block content (wrappers, non-inlinable sections) is
// preserved inline; extracted section blocks become <XSection/> refs.

import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import AboutSection from './HomePage/sections/About';
import SecuritySection from './HomePage/sections/Security';
import OutcomesSection from './HomePage/sections/Outcomes';
import PricingSection from './HomePage/sections/Pricing';
import TeamSection from './HomePage/sections/Team';
import ContactSection from './HomePage/sections/Contact';

export default function HomePage(): React.JSX.Element {
  return (
<StyleProvider siteBackground="none" heroBackground="lightRaysCenter" buttonVariant="arrow">
        <SiteBackgroundSlot />

        

        <HeroSection image="https://storage.googleapis.com/webild/users/user_3FPR77oNxfS1qnbXw22n16Dbq5v/uploaded-1782650449277-oy9fmg7k.png" />

        <AboutSection />

        <SecuritySection />

        <OutcomesSection />

        <PricingSection />

        <TeamSection />

        <ContactSection />

        
      </StyleProvider>
  );
}
