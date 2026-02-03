import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Luxury sports car"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Subtle glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20">
        <div className="max-w-3xl">
          {/* Tagline */}
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-6 opacity-0 animate-fade-up [animation-delay:0.1s] [animation-fill-mode:forwards]">
            Curated Excellence
          </p>

          {/* Main Headline */}
          <h1 className="heading-display text-foreground mb-6 opacity-0 animate-fade-up [animation-delay:0.2s] [animation-fill-mode:forwards]">
            EXCLUSIVE CAR<br />
            <span className="text-gradient-gold">DEALINGS</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-xl mb-10 opacity-0 animate-fade-up [animation-delay:0.3s] [animation-fill-mode:forwards]">
            Delivering unmatched elegance, quality, and excellence in luxury automobiles. 
            Where performance meets precision.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up [animation-delay:0.4s] [animation-fill-mode:forwards]">
            <Button variant="heroSolid" size="xl" className="group" asChild>
              <a href="#collection">
                Explore Collection
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="glass" size="xl">
              Book a Viewing
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-light">
          Drive Further
        </span>
        <ChevronDown className="w-5 h-5 text-primary" />
      </div>
    </section>
  );
};

export default HeroSection;
