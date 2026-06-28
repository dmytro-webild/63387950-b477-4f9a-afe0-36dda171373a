// AUTO-GENERATED shell by per-section-migrate.
// Section bodies live in ./<PageBase>/sections/<X>.tsx. Edit the section
// files directly. Non-block content (wrappers, non-inlinable sections) is
// preserved inline; extracted section blocks become <XSection/> refs.

import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import React from 'react';
import AboutSection from './HomePage/sections/About';
import SecuritySection from './HomePage/sections/Security';
import OutcomesSection from './HomePage/sections/Outcomes';
import PricingSection from './HomePage/sections/Pricing';
import TeamSection from './HomePage/sections/Team';
import ContactSection from './HomePage/sections/Contact';


import HeroSection from './HomePage/sections/Hero';
import HeroNewSection from './HomePage/sections/HeroNew';
import HeroNew2Section from './HomePage/sections/HeroNew2';export default function HomePage(): React.JSX.Element {
  return (
<StyleProvider siteBackground="none" heroBackground="lightRaysCenter" buttonVariant="arrow">
        <SiteBackgroundSlot />

        


        <AboutSection />
      <HeroNew2Section />

        <SecuritySection />

        <OutcomesSection />

        <PricingSection />

        <TeamSection />

        <ContactSection />

        
      </StyleProvider>
  );
}
