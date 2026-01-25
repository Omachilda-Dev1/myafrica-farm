"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { farms, type Farm } from "@/lib/mock-data";
import { FadeInUp, TiltCard, AnimatedCounter } from "@/components/ui/animated";
import { ImageSlider } from "@/components/ui/image-slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  MapPin,
  TrendingUp,
  Clock,
  Users,
  Grid3X3,
  LayoutList,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const cropTypes = ["All", "Coffee", "Citrus", "Grapes", "Tea", "Cocoa", "Avocado"];
const riskLevels = ["All", "Low", "Medium", "High"];
const sortOptions = [
  { value: "roi-high", label: "Highest ROI" },
  { value: "roi-low", label: "Lowest ROI" },
  { value: "funded", label: "Most Funded" },
  { value: "newest", label: "Newest" },
];

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("All");
  const [selectedRisk, setSelectedRisk] = useState("All");
  const [roiRange, setRoiRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("roi-high");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort farms
  const filteredFarms = farms
    .filter((farm) => {
      const matchesSearch =
        farm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farm.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farm.country.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCrop = selectedCrop === "All" || farm.cropType === selectedCrop;
      const matchesRisk =
        selectedRisk === "All" ||
        farm.riskLevel.toLowerCase() === selectedRisk.toLowerCase();
      const matchesROI =
        farm.expectedROI >= roiRange[0] && farm.expectedROI <= roiRange[1];
      return matchesSearch && matchesCrop && matchesRisk && matchesROI;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "roi-high":
          return b.expectedROI - a.expectedROI;
        case "roi-low":
          return a.expectedROI - b.expectedROI;
        case "funded":
          return b.fundingProgress - a.fundingProgress;
        case "newest":
          return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
        default:
          return 0;
      }
    });

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeInUp>
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4 px-4 py-1.5 text-primary border-primary/30">
                Marketplace
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Discover Premium<br />
                <span className="text-gradient font-serif italic">Farm Investments</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Browse carefully vetted agricultural opportunities across Africa.
                Filter by crop type, risk level, and expected returns.
              </p>

              {/* Quick Stats */}
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <div className="glass px-4 py-2 rounded-full">
                  <span className="text-muted-foreground">Active Projects:</span>{" "}
                  <span className="font-bold text-foreground">{farms.length}</span>
                </div>
                <div className="glass px-4 py-2 rounded-full">
                  <span className="text-muted-foreground">Avg. ROI:</span>{" "}
                  <span className="font-bold text-primary">26.3%</span>
                </div>
                <div className="glass px-4 py-2 rounded-full">
                  <span className="text-muted-foreground">Total Funded:</span>{" "}
                  <span className="font-bold text-foreground">$1.2M+</span>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="pb-8 sticky top-20 z-40">
        <div className="container mx-auto px-4 md:px-6">
          <FadeInUp delay={0.1}>
            <div className="glass-heavy rounded-2xl p-4 md:p-6">
              {/* Search and Controls Row */}
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search farms, locations, crops..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 rounded-xl bg-background/50 border-border/50 h-12"
                  />
                </div>

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-48 rounded-xl h-12">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* View Toggle */}
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="rounded-xl h-12 w-12"
                  >
                    <Grid3X3 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="rounded-xl h-12 w-12"
                  >
                    <LayoutList className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="rounded-xl h-12 md:hidden"
                  >
                    <SlidersHorizontal className="w-5 h-5 mr-2" />
                    Filters
                  </Button>
                </div>
              </div>

              {/* Desktop Filters */}
              <div className="hidden md:flex flex-wrap items-center gap-4">
                {/* Crop Type */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Crop:</span>
                  <div className="flex gap-1">
                    {cropTypes.map((crop) => (
                      <button
                        key={crop}
                        onClick={() => setSelectedCrop(crop)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                          selectedCrop === crop
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground"
                        )}
                      >
                        {crop}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Risk Level */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Risk:</span>
                  <div className="flex gap-1">
                    {riskLevels.map((risk) => (
                      <button
                        key={risk}
                        onClick={() => setSelectedRisk(risk)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                          selectedRisk === risk
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground"
                        )}
                      >
                        {risk}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ROI Range */}
                <div className="flex items-center gap-3 ml-auto">
                  <span className="text-sm text-muted-foreground whitespace-nowrap">
                    ROI: {roiRange[0]}% - {roiRange[1]}%
                  </span>
                  <Slider
                    value={roiRange}
                    onValueChange={setRoiRange}
                    min={0}
                    max={50}
                    step={5}
                    className="w-40"
                  />
                </div>
              </div>

              {/* Mobile Filters Panel */}
              {showFilters && (
                <div className="md:hidden mt-4 pt-4 border-t border-border/50 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Filters</span>
                    <button onClick={() => setShowFilters(false)}>
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Mobile Crop Type */}
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Crop Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {cropTypes.map((crop) => (
                        <button
                          key={crop}
                          onClick={() => setSelectedCrop(crop)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            selectedCrop === crop
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted hover:bg-muted/80 text-muted-foreground"
                          )}
                        >
                          {crop}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Risk Level */}
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Risk Level
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {riskLevels.map((risk) => (
                        <button
                          key={risk}
                          onClick={() => setSelectedRisk(risk)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            selectedRisk === risk
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted hover:bg-muted/80 text-muted-foreground"
                          )}
                        >
                          {risk}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile ROI Range */}
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Expected ROI: {roiRange[0]}% - {roiRange[1]}%
                    </label>
                    <Slider
                      value={roiRange}
                      onValueChange={setRoiRange}
                      min={0}
                      max={50}
                      step={5}
                    />
                  </div>
                </div>
              )}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Results */}
      <section className="py-8 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filteredFarms.length}</span>{" "}
              investment opportunities
            </p>
          </div>

          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFarms.map((farm, index) => (
                <FadeInUp key={farm.id} delay={index * 0.05}>
                  <FarmCard farm={farm} />
                </FadeInUp>
              ))}
            </div>
          )}

          {/* List View */}
          {viewMode === "list" && (
            <div className="space-y-4">
              {filteredFarms.map((farm, index) => (
                <FadeInUp key={farm.id} delay={index * 0.05}>
                  <FarmListItem farm={farm} />
                </FadeInUp>
              ))}
            </div>
          )}

          {/* No Results */}
          {filteredFarms.length === 0 && (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">No farms found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search query
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCrop("All");
                  setSelectedRisk("All");
                  setRoiRange([0, 50]);
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

// Farm Card Component
function FarmCard({ farm }: { farm: Farm }) {
  return (
    <TiltCard>
      <Link href={`/project/${farm.id}`}>
        <div className="glass-heavy rounded-2xl overflow-hidden h-full group hover:glow-border-emerald transition-all duration-300">
          <div className="relative aspect-video">
            <ImageSlider images={farm.images} showControls={false} />
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
                {farm.cropType}
              </Badge>
            </div>
            <div className="absolute top-3 right-3 z-10">
              <Badge
                variant="outline"
                className={cn(
                  "backdrop-blur-sm border-white/30 text-white capitalize",
                  farm.riskLevel === "low" && "bg-green-500/20",
                  farm.riskLevel === "medium" && "bg-yellow-500/20",
                  farm.riskLevel === "high" && "bg-red-500/20"
                )}
              >
                {farm.riskLevel} risk
              </Badge>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
              <MapPin className="w-4 h-4" />
              {farm.location}, {farm.country}
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {farm.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {farm.description}
            </p>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 rounded-lg bg-primary/5">
                <TrendingUp className="w-4 h-4 text-primary mx-auto mb-1" />
                <div className="text-lg font-bold text-foreground">{farm.expectedROI}%</div>
                <div className="text-xs text-muted-foreground">ROI</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-accent/10">
                <Clock className="w-4 h-4 text-accent mx-auto mb-1" />
                <div className="text-lg font-bold text-foreground">{farm.duration}</div>
                <div className="text-xs text-muted-foreground">Months</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-primary/5">
                <Users className="w-4 h-4 text-primary mx-auto mb-1" />
                <div className="text-lg font-bold text-foreground">{farm.investors}</div>
                <div className="text-xs text-muted-foreground">Investors</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-foreground">{farm.fundingProgress}%</span>
              </div>
              <Progress value={farm.fundingProgress} className="h-2" />
              <div className="flex justify-between text-xs mt-1 text-muted-foreground">
                <span>${(farm.raisedAmount / 1000).toFixed(0)}K raised</span>
                <span>${(farm.targetAmount / 1000).toFixed(0)}K goal</span>
              </div>
            </div>

            <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
              View Details
            </Button>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

// Farm List Item Component
function FarmListItem({ farm }: { farm: Farm }) {
  return (
    <Link href={`/project/${farm.id}`}>
      <div className="glass-heavy rounded-2xl overflow-hidden group hover:glow-border-emerald transition-all duration-300">
        <div className="flex flex-col md:flex-row">
          <div className="relative w-full md:w-64 h-48 md:h-auto flex-shrink-0">
            <Image
              src={farm.images[0] || "/placeholder.svg"}
              alt={farm.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground backdrop-blur-sm">
              {farm.cropType}
            </Badge>
          </div>

          <div className="flex-1 p-5">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      "capitalize",
                      farm.riskLevel === "low" && "border-green-500 text-green-600",
                      farm.riskLevel === "medium" && "border-yellow-500 text-yellow-600",
                      farm.riskLevel === "high" && "border-red-500 text-red-600"
                    )}
                  >
                    {farm.riskLevel} risk
                  </Badge>
                  <span className="flex items-center gap-1 text-muted-foreground text-sm">
                    <MapPin className="w-3 h-3" />
                    {farm.location}, {farm.country}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {farm.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{farm.description}</p>
              </div>

              <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-2">
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{farm.expectedROI}%</div>
                  <div className="text-xs text-muted-foreground">Expected ROI</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-foreground">{farm.duration} mo</div>
                  <div className="text-xs text-muted-foreground">Duration</div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">
                    ${(farm.raisedAmount / 1000).toFixed(0)}K of ${(farm.targetAmount / 1000).toFixed(0)}K
                  </span>
                  <span className="font-medium text-foreground">{farm.fundingProgress}%</span>
                </div>
                <Progress value={farm.fundingProgress} className="h-2" />
              </div>
              <Button className="md:w-auto rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
                Invest Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
