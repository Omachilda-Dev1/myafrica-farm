"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { farms } from "@/lib/mock-data";
import { FadeInUp, TiltCard, GlowCard } from "@/components/ui/animated";
import { ImageSlider } from "@/components/ui/image-slider";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  MapPin,
  TrendingUp,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function FeaturedFarms() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredFarms = farms.slice(0, 4);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredFarms.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + featuredFarms.length) % featuredFarms.length
    );
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <FadeInUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Badge variant="outline" className="mb-4 px-4 py-1.5 text-primary border-primary/30">
                Featured Opportunities
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                Premium Farm<br />
                <span className="text-gradient font-serif italic">Investments</span>
              </h2>
              <p className="text-muted-foreground max-w-lg">
                Carefully vetted agricultural projects offering sustainable returns and meaningful impact.
              </p>
            </div>
            <Link href="/marketplace">
              <Button variant="outline" className="group rounded-xl bg-transparent">
                View All Farms
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </FadeInUp>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-2 gap-6">
          {/* Main Featured Card */}
          <FadeInUp delay={0.1}>
            <TiltCard>
              <div className="glass-heavy rounded-3xl overflow-hidden h-full">
                <div className="relative aspect-[4/3]">
                  <ImageSlider
                    images={featuredFarms[0].images}
                    className="h-full"
                    aspectRatio="wide"
                  />
                  <div className="absolute top-4 left-4 z-10">
                    <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
                      {featuredFarms[0].cropType}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <Badge
                      variant="outline"
                      className={cn(
                        "backdrop-blur-sm border-white/30 text-white",
                        featuredFarms[0].riskLevel === "low" && "bg-green-500/20",
                        featuredFarms[0].riskLevel === "medium" && "bg-yellow-500/20",
                        featuredFarms[0].riskLevel === "high" && "bg-red-500/20"
                      )}
                    >
                      {featuredFarms[0].riskLevel} risk
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    {featuredFarms[0].location}, {featuredFarms[0].country}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {featuredFarms[0].name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {featuredFarms[0].description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 rounded-xl bg-primary/5">
                      <TrendingUp className="w-5 h-5 text-primary mx-auto mb-1" />
                      <div className="text-lg font-bold text-foreground">
                        {featuredFarms[0].expectedROI}%
                      </div>
                      <div className="text-xs text-muted-foreground">Expected ROI</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-accent/10">
                      <Clock className="w-5 h-5 text-accent mx-auto mb-1" />
                      <div className="text-lg font-bold text-foreground">
                        {featuredFarms[0].duration}
                      </div>
                      <div className="text-xs text-muted-foreground">Months</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-primary/5">
                      <Users className="w-5 h-5 text-primary mx-auto mb-1" />
                      <div className="text-lg font-bold text-foreground">
                        {featuredFarms[0].investors}
                      </div>
                      <div className="text-xs text-muted-foreground">Investors</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Funding Progress</span>
                      <span className="font-semibold text-foreground">
                        {featuredFarms[0].fundingProgress}%
                      </span>
                    </div>
                    <Progress value={featuredFarms[0].fundingProgress} className="h-2" />
                    <div className="flex justify-between text-xs mt-1 text-muted-foreground">
                      <span>
                        ${(featuredFarms[0].raisedAmount / 1000).toFixed(0)}K raised
                      </span>
                      <span>
                        ${(featuredFarms[0].targetAmount / 1000).toFixed(0)}K goal
                      </span>
                    </div>
                  </div>

                  <Link href={`/project/${featuredFarms[0].id}`}>
                    <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </TiltCard>
          </FadeInUp>

          {/* Secondary Cards */}
          <div className="grid gap-6">
            {featuredFarms.slice(1, 4).map((farm, index) => (
              <FadeInUp key={farm.id} delay={0.2 + index * 0.1}>
                <TiltCard>
                  <Link href={`/project/${farm.id}`}>
                    <div className="glass-heavy rounded-2xl overflow-hidden flex group hover:glow-border-emerald transition-all duration-300">
                      <div className="relative w-48 flex-shrink-0">
                        <Image
                          src={farm.images[0] || "/placeholder.svg"}
                          alt={farm.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50" />
                      </div>
                      <div className="p-4 flex-1">
                        <Badge variant="outline" className="mb-2 text-xs">
                          {farm.cropType}
                        </Badge>
                        <h4 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {farm.name}
                        </h4>
                        <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3">
                          <MapPin className="w-3 h-3" />
                          {farm.location}, {farm.country}
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-lg font-bold text-primary">
                              {farm.expectedROI}% ROI
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {farm.duration} months
                            </div>
                          </div>
                          <div className="text-right">
                            <Progress
                              value={farm.fundingProgress}
                              className="w-20 h-1.5 mb-1"
                            />
                            <div className="text-xs text-muted-foreground">
                              {farm.fundingProgress}% funded
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </FadeInUp>
            ))}
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {featuredFarms.map((farm) => (
                <div key={farm.id} className="w-full flex-shrink-0 px-2">
                  <div className="glass-heavy rounded-2xl overflow-hidden">
                    <div className="relative aspect-video">
                      <ImageSlider images={farm.images} showControls={false} />
                      <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground">
                        {farm.cropType}
                      </Badge>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
                        <MapPin className="w-4 h-4" />
                        {farm.location}, {farm.country}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{farm.name}</h3>
                      <div className="flex items-center gap-4 mb-4">
                        <div>
                          <div className="text-xl font-bold text-primary">{farm.expectedROI}%</div>
                          <div className="text-xs text-muted-foreground">ROI</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-foreground">{farm.duration}</div>
                          <div className="text-xs text-muted-foreground">Months</div>
                        </div>
                      </div>
                      <Progress value={farm.fundingProgress} className="h-2 mb-2" />
                      <div className="text-xs text-muted-foreground mb-4">
                        {farm.fundingProgress}% funded
                      </div>
                      <Link href={`/project/${farm.id}`}>
                        <Button className="w-full rounded-xl">View Details</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Carousel Controls */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {featuredFarms.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all",
                    index === currentIndex ? "bg-primary w-6" : "bg-muted-foreground/30"
                  )}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
