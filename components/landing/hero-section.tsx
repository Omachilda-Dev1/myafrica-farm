"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AnimatedCounter,
  FadeInUp,
  TextReveal,
  Magnetic,
  RippleButton,
} from "@/components/ui/animated";
import { platformStats } from "@/lib/mock-data";
import { ArrowRight, Play, TrendingUp, Users, Leaf, Globe } from "lucide-react";

const heroImages = [
  "/images/hero-farm-1.jpg",
  "/images/hero-farm-2.jpg",
  "/images/hero-farm-3.jpg",
];

export function HeroSection() {
  const [currentBg, setCurrentBg] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Images */}
      {heroImages.map((url, index) => (
        <div
          key={url}
          className="absolute inset-0 transition-opacity duration-[2000ms]"
          style={{
            opacity: currentBg === index ? 1 : 0,
            backgroundImage: `url(${url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

      {/* Animated Particles/Grain Effect */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <FadeInUp delay={0}>
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-foreground">
                Trusted by {platformStats.totalInvestors.toLocaleString()}+ investors worldwide
              </span>
            </div>
          </FadeInUp>

          {/* Main Headline */}
          <FadeInUp delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-foreground">Invest in Africa's</span>
              <span className="block text-gradient font-serif italic mt-2">
                Agricultural Future
              </span>
            </h1>
          </FadeInUp>

          {/* Subheadline */}
          <FadeInUp delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Access premium farm investment opportunities with transparent ROI tracking,
              sustainable impact metrics, and direct connection to Africa's finest agricultural ventures.
            </p>
          </FadeInUp>

          {/* CTA Buttons */}
          <FadeInUp delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Magnetic>
                <Link href="/marketplace">
                  <RippleButton variant="primary" className="group">
                    <span className="flex items-center gap-2">
                      Explore Farms
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </RippleButton>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/dashboard">
                  <RippleButton variant="outline" className="group">
                    <span className="flex items-center gap-2">
                      <Play className="w-4 h-4" />
                      View Dashboard
                    </span>
                  </RippleButton>
                </Link>
              </Magnetic>
            </div>
          </FadeInUp>

          {/* Stats Cards */}
          {mounted && (
            <FadeInUp delay={0.4}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                <div className="glass-heavy rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    <AnimatedCounter end={125} suffix="M+" prefix="$" />
                  </div>
                  <div className="text-sm text-muted-foreground">Total Invested</div>
                </div>

                <div className="glass-heavy rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-3">
                    <Leaf className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    <AnimatedCounter end={platformStats.activeFarms} />
                  </div>
                  <div className="text-sm text-muted-foreground">Active Farms</div>
                </div>

                <div className="glass-heavy rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    <AnimatedCounter end={24500} suffix="+" />
                  </div>
                  <div className="text-sm text-muted-foreground">Investors</div>
                </div>

                <div className="glass-heavy rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    <AnimatedCounter end={platformStats.projectedROI} decimals={1} suffix="%" />
                  </div>
                  <div className="text-sm text-muted-foreground">Avg. ROI</div>
                </div>
              </div>
            </FadeInUp>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
}
