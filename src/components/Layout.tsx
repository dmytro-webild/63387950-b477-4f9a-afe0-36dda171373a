import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleReveal from "@/components/sections/footer/FooterSimpleReveal";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarCentered
                logo="MERYDIAN"
                navItems={[
                  { name: "Security", href: "#security" },
                  { name: "Process", href: "#process" },
                  { name: "Pricing", href: "#pricing" },
                  { name: "Team", href: "#team" },
                ]}
                ctaButton={{ text: "Book Discovery Call", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleReveal
                brand="MERYDIAN"
                columns={[
                  {
                    title: "Product",
                    items: [
                      { label: "Security", href: "#security" },
                      { label: "Process", href: "#process" },
                      { label: "Pricing", href: "#pricing" },
                    ],
                  },
                  {
                    title: "Company",
                    items: [
                      { label: "Team", href: "#team" },
                      { label: "Contact", href: "#contact" },
                      { label: "Book a Call", href: "#contact" },
                    ],
                  },
                  {
                    title: "Legal",
                    items: [
                      { label: "Terms of Service", href: "/terms" },
                      { label: "Privacy Policy", href: "/privacy" },
                    ],
                  },
                ]}
                copyright="© 2024 Merydian. All rights reserved."
                links={[
                  { label: "Terms", href: "/terms" },
                  { label: "Privacy", href: "/privacy" },
                ]}
              />
    </StyleProvider>
  );
}
