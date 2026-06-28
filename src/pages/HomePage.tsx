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
            tag="Results"
            title="Real results from smart automation"
            description=""
            features={[
              { icon: Clock, title: "10+ Hours Saved", description: "Per client, per week. AI handles the grind." },
              { icon: Zap, title: "24/7 Delivery", description: "Videos and workflows running around the clock." },
              { icon: Layers, title: "2 Services, 1 Team", description: "AI automation and video editing under one roof." },
            ]}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingLayeredCards
            tag="Pricing"
            title="Simple pricing. No hidden fees."
            description="Clear rates, fast delivery, and work that actually moves your business forward."
            plans={[
              {
                tag: "Video Editing",
                price: "$30–$60",
                description: "Per reel, delivered fast.",
                primaryButton: { text: "Get Started", href: "#contact" },
                features: [
                  "Short-form reels & clips",
                  "Long-form YouTube edits",
                  "Color grading & sound design",
                  "Fast turnaround times",
                ],
              },
              {
                tag: "AI Chatbots & Voice",
                price: "$1,500+",
                description: "Custom AI agents for your business.",
                primaryButton: { text: "Get Started", href: "#contact" },
                features: [
                  "Customer support bots",
                  "Voice AI receptionists",
                  "Lead generation agents",
                  "Internal knowledge bases",
                ],
              },
              {
                tag: "Web & Mobile Apps",
                price: "$3,000+",
                description: "Full-stack development.",
                primaryButton: { text: "Get Started", href: "#contact" },
                features: [
                  "Custom web applications",
                  "iOS & Android apps",
                  "SaaS platforms",
                  "API integrations",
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
