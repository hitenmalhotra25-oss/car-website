import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import carHeadlight from "@/assets/car-headlight.jpg";

const LifestyleSection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={carHeadlight}
          alt="Luxury car detail"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-2xl">
          {/* Tagline */}
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-6">
            Elevate Your Experience
          </p>

          {/* Headline */}
          <h2 className="heading-section text-foreground mb-6">
            DRIVE INTO<br />
            <span className="text-gradient-gold">STYLE</span>
          </h2>

          {/* Description */}
          <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
            Explore handpicked vehicles that combine elegance, comfort, and cutting-edge performance. 
            Every detail matters. Every journey becomes an experience.
          </p>

          {/* CTA */}
          <Button variant="heroSolid" size="xl" className="group">
            Browse Collection
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;
