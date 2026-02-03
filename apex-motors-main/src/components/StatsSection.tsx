import { Gauge, Zap, Compass, Timer, Power } from "lucide-react";

const stats = [
  {
    icon: Gauge,
    value: "320",
    unit: "km/h",
    label: "Top Speed",
  },
  {
    icon: Power,
    value: "670",
    unit: "HP",
    label: "Engine Power",
  },
  {
    icon: Compass,
    value: "AWD",
    unit: "",
    label: "Steering",
  },
  {
    icon: Timer,
    value: "2.9",
    unit: "sec",
    label: "0-100 km/h",
  },
  {
    icon: Zap,
    value: "800",
    unit: "Nm",
    label: "Torque",
  },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="stat-card text-center group cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              
              {/* Value */}
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="font-display text-4xl text-foreground">
                  {stat.value}
                </span>
                <span className="text-sm text-primary uppercase tracking-wider">
                  {stat.unit}
                </span>
              </div>
              
              {/* Label */}
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
