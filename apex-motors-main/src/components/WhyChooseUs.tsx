import { Shield, Cpu, Headphones, Fuel } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Reliability",
    description: "Every vehicle undergoes rigorous inspection. Only the finest pass our standards.",
  },
  {
    icon: Cpu,
    title: "Advanced Technology",
    description: "Cutting-edge systems and innovative features define our curated selection.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated concierge service available around the clock for our clients.",
  },
  {
    icon: Fuel,
    title: "Efficiency",
    description: "Performance without compromise. Maximum power, optimized consumption.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Our Promise
          </p>
          <h2 className="heading-section text-foreground mb-4">
            Why Choose Us
          </h2>
          <div className="section-divider" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-8 text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              
              {/* Title */}
              <h3 className="heading-card text-foreground mb-3">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
