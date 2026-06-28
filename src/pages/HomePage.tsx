import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import FeaturesBento from "@/components/sections/features/FeaturesBento";
import FeaturesBorderGlow from "@/components/sections/features/FeaturesBorderGlow";
import AboutText from "@/components/sections/about/AboutText";
import PricingLayeredCards from "@/components/sections/pricing/PricingLayeredCards";
import TeamOverlayCards from "@/components/sections/team/TeamOverlayCards";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import { Shield, AlertTriangle, Bug, FileWarning, Skull, Lock, Clock, Zap, Layers } from "lucide-react";

export default function HomePage() {
  return (
<StyleProvider siteBackground="none" heroBackground="lightRaysCenter" buttonVariant="arrow">
        <SiteBackgroundSlot />

        

        <div id="hero" data-section="hero">
          <HeroBillboard
            tag="Enterprise AI Infrastructure"
            title="AI Automation & Video Editing. Built for Results."
            description="Done-for-you AI systems and professional video editing, delivered under one roof. Save hours every week and grow faster without the guesswork."
            primaryButton={{ text: "Book Discovery Call", href: "#contact" }}
            secondaryButton={{ text: "Learn More", href: "#security" }}
            imageSrc="https://storage.googleapis.com/webild/default/templates/merydian/breakdown.avif"
          />
        </div>

        <div id="about" data-section="about">
          <AboutText
            title="Lomotron builds AI systems that run your business on autopilot. We craft videos that stop the scroll and convert. Automation. Editing. Results."
            primaryButton={{ text: "Book Discovery Call", href: "#contact" }}
            secondaryButton={{ text: "Learn More", href: "#security" }}
          />
        </div>

        <div id="security" data-section="security">
          <FeaturesBento
            tag="The Problem"
            title="Powerful to build. Costly to build wrong."
            description="Lomotron is your edge. AI automation, software development, and video editing — engineered to grow your business, cut wasted hours, and leave your competition behind."
            primaryButton={{ text: "Book Discovery Call", href: "#contact" }}
            secondaryButton={{ text: "Learn More", href: "#process" }}
            features={[
              {
                bentoComponent: "orbiting-icons",
                centerIcon: Zap,
                orbitIcons: [Layers, Clock, Zap, Layers],
                title: "AI Automation",
                description: "Repetitive tasks automated end-to-end so your team focuses on what matters.",
              },
              {
                bentoComponent: "tilted-stack-cards",
                stackCards: [
                  { icon: Zap, title: "Lead Generation", subtitle: "Automated", detail: "Active" },
                  { icon: Layers, title: "Data Sync", subtitle: "Real-time", detail: "Running" },
                  { icon: Clock, title: "Email Outreach", subtitle: "Scheduled", detail: "Optimized" },
                ],
                title: "Workflow Systems",
                description: "Custom AI pipelines built to save 10+ hours every week without the manual work.",
              },
              {
                bentoComponent: "chat-marquee",
                aiIcon: Zap,
                userIcon: Layers,
                exchanges: [
                  { userMessage: "Edit this raw footage", aiResponse: "Applying color grade and cuts..." },
                  { userMessage: "Add captions and effects", aiResponse: "Generating dynamic subtitles..." },
                  { userMessage: "Export for TikTok", aiResponse: "Rendering in 9:16 format..." },
                ],
                placeholder: "Enter editing prompt...",
                title: "Video Editing",
                description: "Scroll-stopping edits crafted for social, ads, and brand content that converts.",
              },
              {
                bentoComponent: "icon-text-marquee",
                centerIcon: Clock,
                marqueeTexts: ["Raw footage ingested", "Audio synced", "Color graded", "Final export ready"],
                title: "Content Pipeline",
                description: "From raw footage to published content — fully managed, fast turnaround.",
              },
            ]}
          />
        </div>

        <div id="outcomes" data-section="outcomes">
          <FeaturesBorderGlow
            tag="Outcomes"
            title="Real outcomes from AI automation & video editing"
            description=""
            features={[
              { icon: Clock, title: "10+ Hours Saved", description: "Per week, per team member with automated workflows." },
              { icon: Zap, title: "Faster Turnarounds", description: "High-quality video edits delivered in record time." },
              { icon: Layers, title: "Seamless Systems", description: "Custom AI pipelines integrated into your business." },
            ]}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingLayeredCards
            tag="Pricing"
            title="One-time deployment. No subscriptions."
            description="You pay once. You own the infrastructure. No recurring fees, no vendor lock-in."
            plans={[
              {
                tag: "Single Department",
                price: "$5,000",
                description: "AI automation for one department.",
                primaryButton: { text: "Get Started", href: "#contact" },
                features: [
                  "Multiple OpenClaw instances",
                  "Docker containerization",
                  "Management dashboard",
                  "14-day support",
                ],
              },
              {
                tag: "Multi-Department",
                price: "$12,000",
                description: "AI operations across multiple teams.",
                primaryButton: { text: "Get Started", href: "#contact" },
                features: [
                  "Everything in Tier 1",
                  "Cross-department orchestration",
                  "Role-based permissions",
                  "30-day support",
                ],
              },
              {
                tag: "On-Site",
                price: "$25,000",
                description: "Zero cloud dependency. Air-gapped.",
                primaryButton: { text: "Get Started", href: "#contact" },
                features: [
                  "Everything in Tier 2",
                  "Physical hardware install",
                  "In-person training",
                  "60-day support",
                ],
              },
            ]}
          />
        </div>

        <div id="team" data-section="team">
          <TeamOverlayCards
            tag="Team"
            title="Built by engineers who've deployed AI at scale"
            description="Years of experience building secure infrastructure for enterprise clients."
            members={[
              {
                name: "Brody Glanville",
                role: "CEO",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/merydian/team/ceo.webp",
              },
              {
                name: "Bennett Spooner",
                role: "COO",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/merydian/team/coo.webp",
              },
              {
                name: "Jesse Rurka",
                role: "CTO",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/merydian/team/cto.webp",
              },
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCenter
            tag="Get Started"
            title="Ready to deploy secure AI infrastructure?"
            description="Book a discovery call and get started in weeks, not months."
            inputPlaceholder="Enter your email"
            buttonText="Book Discovery Call"
          />
        </div>

        
      </StyleProvider>
  );
}
