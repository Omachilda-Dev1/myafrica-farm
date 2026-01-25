"use client";

import { sustainabilityImpact } from "@/lib/mock-data";
import { FadeInUp, AnimatedCounter, Parallax } from "@/components/ui/animated";
import { Badge } from "@/components/ui/badge";
import { Users, Leaf, Wind, Droplet, Briefcase } from "lucide-react";

const impactMetrics = [
  {
    icon: Users,
    value: sustainabilityImpact.farmersSupported,
    label: "Farmers Supported",
    suffix: "+",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Leaf,
    value: sustainabilityImpact.hectaresManaged,
    label: "Hectares Managed",
    suffix: "+",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Wind,
    value: sustainabilityImpact.co2Offset,
    label: "Tons CO2 Offset",
    suffix: "+",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Droplet,
    value: sustainabilityImpact.waterSaved,
    label: "Liters Water Saved",
    suffix: "",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Briefcase,
    value: sustainabilityImpact.jobsCreated,
    label: "Jobs Created",
    suffix: "+",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

export function ImpactSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0">
        <Parallax speed={0.3} className="h-full">
          <div
            className="h-[120%] w-full"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </Parallax>
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/90 dark:bg-background/95" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <FadeInUp>
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1.5 text-primary border-primary/30">
              Sustainability Impact
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Growing More Than<br />
              <span className="text-gradient font-serif italic">Just Returns</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every investment contributes to sustainable agriculture, supporting local communities
              and protecting our planet for future generations.
            </p>
          </div>
        </FadeInUp>

        {/* Impact Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {impactMetrics.map((metric, index) => (
            <FadeInUp key={metric.label} delay={0.1 * index}>
              <div className="glass-heavy rounded-2xl p-6 text-center hover:scale-105 hover:glow-emerald transition-all duration-300 group">
                <div
                  className={`w-14 h-14 rounded-xl ${metric.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <metric.icon className={`w-7 h-7 ${metric.color}`} />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                  <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            </FadeInUp>
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeInUp delay={0.6}>
          <div className="mt-16 text-center">
            <div className="glass-heavy rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Join the Sustainable Agriculture Movement
              </h3>
              <p className="text-muted-foreground mb-6">
                Your investment does more than generate returns. It empowers farmers,
                preserves ecosystems, and builds food security for millions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="glass rounded-full px-6 py-3 text-sm font-medium text-foreground">
                  Certified Sustainable
                </div>
                <div className="glass rounded-full px-6 py-3 text-sm font-medium text-foreground">
                  Carbon Negative
                </div>
                <div className="glass rounded-full px-6 py-3 text-sm font-medium text-foreground">
                  Fair Trade
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
