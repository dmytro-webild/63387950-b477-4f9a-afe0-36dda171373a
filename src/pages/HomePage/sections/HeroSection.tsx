import ButtonArrow from '@/components/ui/ButtonArrow';
import TextAnimation from '@/components/ui/TextAnimation';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function HeroSection() {
  return (
    <section data-webild-section="hero-section" id="hero-section" className="relative w-full py-24 lg:py-32 bg-background flex flex-col items-center justify-center text-center min-h-[60vh]">
      <div className="w-content-width mx-auto flex flex-col items-center">
        <TextAnimation 
          text="Lomotron builds AI systems that run your business on autopilot. We craft videos that stop the scroll" 
          variant="fade-blur" 
          tag="h1" 
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground max-w-4xl tracking-tight"
          gradientText={false}
        />
        
        <ScrollReveal variant="fade" delay={0.2} className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <ButtonArrow text="Book Discovery Call" variant="primary" href="#" />
          <ButtonArrow text="Learn More" variant="secondary" href="#" />
        </ScrollReveal>
      </div>
    </section>
  )
}