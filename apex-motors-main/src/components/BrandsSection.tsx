const brands = [
  { name: "BMW", logo: "BMW" },
  { name: "Audi", logo: "AUDI" },
  { name: "Mercedes", logo: "MERCEDES" },
  { name: "Tesla", logo: "TESLA" },
  { name: "Bugatti", logo: "BUGATTI" },
  { name: "Porsche", logo: "PORSCHE" },
  { name: "Bentley", logo: "BENTLEY" },
  { name: "Maserati", logo: "MASERATI" },
];

const BrandsSection = () => {
  return (
    <section id="brands" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Our Partners
          </p>
          <h2 className="heading-section text-foreground mb-4">
            Find Your Brand
          </h2>
          <div className="section-divider" />
        </div>

        {/* Brand Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="brand-card aspect-[4/3] cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="text-center">
                <span className="font-display text-2xl md:text-3xl tracking-[0.2em] text-muted-foreground group-hover:text-foreground transition-colors">
                  {brand.logo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
