import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

export default function HeroNew2() {
  return (
    <section className="relative w-full pt-32 pb-24 bg-background overflow-hidden" data-webild-section="hero-new2">
      <div className="w-content-width mx-auto flex flex-col items-center text-center">
        <TextAnimation 
          text="Lomotron builds AI systems that run your business on autopilot. We craft videos that stop the scroll and drive revenue." 
          variant="fade-blur" 
          tag="h1" 
          className="text-5xl md:text-7xl font-bold text-foreground max-w-4xl mb-8" 
          gradientText={false} 
        />
        
        <ScrollReveal variant="fade" delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button text="Book Discovery Call" variant="primary" href="#contact" />
          <Button text="Learn More" variant="secondary" href="#about" />
        </ScrollReveal>

        <ScrollReveal variant="fade" delay={0.4} className="w-full max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-lg overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
            <ImageOrVideo 
              imageSrc="https://picsum.photos/seed/198625310/1200/800" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-colors duration-500 group-hover:bg-black/40">
              <div className="w-20 h-20 rounded-full bg-primary-cta flex items-center justify-center backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 shadow-lg">
                <svg className="w-8 h-8 text-primary-cta-text ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}