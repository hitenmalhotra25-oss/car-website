import { Button } from "@/components/ui/button";
import { ArrowRight, Gauge, Zap, Power } from "lucide-react";
import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import car3 from "@/assets/car-3.jpg";
import car4 from "@/assets/car-4.jpg";

const cars = [
  {
    id: 1,
    name: "Phantom GT",
    category: "Sports Coupe",
    image: car1,
    specs: {
      speed: "320 km/h",
      engine: "V8 Twin-Turbo",
      power: "670 HP",
    },
    price: "$245,000",
  },
  {
    id: 2,
    name: "Elevation X",
    category: "Luxury SUV",
    image: car2,
    specs: {
      speed: "280 km/h",
      engine: "V6 Hybrid",
      power: "450 HP",
    },
    price: "$185,000",
  },
  {
    id: 3,
    name: "Inferno RS",
    category: "Supercar",
    image: car3,
    specs: {
      speed: "350 km/h",
      engine: "V10 Naturally Aspirated",
      power: "780 HP",
    },
    price: "$385,000",
  },
  {
    id: 4,
    name: "Executive S",
    category: "Premium Sedan",
    image: car4,
    specs: {
      speed: "260 km/h",
      engine: "Inline-6 Turbo",
      power: "380 HP",
    },
    price: "$125,000",
  },
];

const CarCollection = () => {
  return (
    <section id="collection" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Featured Vehicles
          </p>
          <h2 className="heading-section text-foreground mb-4">
            Most Searched Cars
          </h2>
          <div className="section-divider" />
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cars.map((car, index) => (
            <div
              key={car.id}
              className="car-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full">
                  <span className="text-xs uppercase tracking-widest text-primary">
                    {car.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Name & Price */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="heading-card text-foreground mb-1">
                      {car.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {car.category}
                    </p>
                  </div>
                  <span className="font-display text-2xl text-primary">
                    {car.price}
                  </span>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-6 mb-6 pt-4 border-t border-border/30">
                  <div className="flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">{car.specs.speed}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">{car.specs.engine}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Power className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">{car.specs.power}</span>
                  </div>
                </div>

                {/* CTA */}
                <Button variant="hero" className="w-full group/btn">
                  View Details
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="glass" size="lg">
            View Full Collection
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CarCollection;
