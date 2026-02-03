const LuxuryStory = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Our Philosophy
          </p>
          <h2 className="heading-section text-foreground mb-6">
            The Art of Luxury
          </h2>
          <div className="section-divider mb-12" />

          {/* Story Content */}
          <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              We believe luxury is not about excess — it's about precision. Every vehicle in our collection 
              represents the pinnacle of automotive engineering and design excellence.
            </p>
            <p>
              From the hand-stitched leather interiors to the precision-tuned engines, our curated selection 
              embodies craftsmanship that transcends ordinary expectations. We don't just sell cars. 
              We deliver experiences.
            </p>
            <p className="text-foreground font-normal">
              This is more than transportation. This is a statement.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/30">
            <div className="text-center">
              <span className="font-display text-5xl text-primary">15+</span>
              <p className="text-sm text-muted-foreground uppercase tracking-widest mt-2">
                Years Experience
              </p>
            </div>
            <div className="text-center">
              <span className="font-display text-5xl text-primary">500+</span>
              <p className="text-sm text-muted-foreground uppercase tracking-widest mt-2">
                Cars Delivered
              </p>
            </div>
            <div className="text-center">
              <span className="font-display text-5xl text-primary">98%</span>
              <p className="text-sm text-muted-foreground uppercase tracking-widest mt-2">
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LuxuryStory;
