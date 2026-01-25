"use client";

import { useState, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { farms } from "@/lib/mock-data";
import { FadeInUp, AnimatedCounter, TiltCard } from "@/components/ui/animated";
import { ImageSlider } from "@/components/ui/image-slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  MapPin,
  TrendingUp,
  Clock,
  Users,
  ArrowLeft,
  Shield,
  Leaf,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Target,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ROI projection data
const roiProjectionData = [
  { month: "M0", value: 100, projected: 100 },
  { month: "M3", value: 100, projected: 106 },
  { month: "M6", value: 100, projected: 112 },
  { month: "M9", value: 100, projected: 118 },
  { month: "M12", value: 100, projected: 124 },
  { month: "M15", value: 100, projected: 130 },
  { month: "M18", value: 100, projected: 136 },
];

// Timeline milestones
const milestones = [
  { phase: "Seed Planting", date: "Mar 2024", status: "completed" },
  { phase: "Growth Phase", date: "Jun 2024", status: "completed" },
  { phase: "Harvest Prep", date: "Sep 2024", status: "active" },
  { phase: "First Harvest", date: "Dec 2024", status: "upcoming" },
  { phase: "Distribution", date: "Feb 2025", status: "upcoming" },
  { phase: "Returns Payout", date: "Apr 2025", status: "upcoming" },
];

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [investmentAmount, setInvestmentAmount] = useState(5000);
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);

  const farm = farms.find((f) => f.id === id);

  if (!farm) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Farm not found</h1>
          <Button onClick={() => router.push("/marketplace")}>
            Back to Marketplace
          </Button>
        </div>
      </main>
    );
  }

  const projectedReturns = investmentAmount * (farm.expectedROI / 100);
  const totalReturn = investmentAmount + projectedReturns;

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section with Image Slider */}
      <section className="relative pt-20">
        <div className="h-[50vh] md:h-[60vh] relative">
          <ImageSlider
            images={farm.images}
            aspectRatio="wide"
            className="h-full rounded-none"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

          {/* Back Button */}
          <div className="absolute top-8 left-4 md:left-8 z-10">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="glass rounded-xl"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>

          {/* Badges */}
          <div className="absolute top-8 right-4 md:right-8 z-10 flex gap-2">
            <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm text-sm px-4 py-1.5">
              {farm.cropType}
            </Badge>
            <Badge
              variant="outline"
              className={cn(
                "backdrop-blur-sm border-white/30 text-white capitalize text-sm px-4 py-1.5",
                farm.riskLevel === "low" && "bg-green-500/20",
                farm.riskLevel === "medium" && "bg-yellow-500/20",
                farm.riskLevel === "high" && "bg-red-500/20"
              )}
            >
              {farm.riskLevel} risk
            </Badge>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative -mt-32 z-10 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title Card */}
              <FadeInUp>
                <div className="glass-heavy rounded-3xl p-6 md:p-8">
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <MapPin className="w-5 h-5" />
                    {farm.location}, {farm.country}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {farm.name}
                  </h1>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {farm.description}
                  </p>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    <div className="text-center p-4 rounded-xl bg-primary/5">
                      <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {farm.expectedROI}%
                      </div>
                      <div className="text-sm text-muted-foreground">Expected ROI</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-accent/10">
                      <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {farm.duration} mo
                      </div>
                      <div className="text-sm text-muted-foreground">Duration</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-primary/5">
                      <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {farm.investors}
                      </div>
                      <div className="text-sm text-muted-foreground">Investors</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-accent/10">
                      <Target className="w-6 h-6 text-accent mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        ${(farm.targetAmount / 1000).toFixed(0)}K
                      </div>
                      <div className="text-sm text-muted-foreground">Target</div>
                    </div>
                  </div>
                </div>
              </FadeInUp>

              {/* Funding Progress */}
              <FadeInUp delay={0.1}>
                <div className="glass-heavy rounded-3xl p-6 md:p-8">
                  <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Funding Progress
                  </h2>
                  <div className="mb-4">
                    <div className="flex justify-between text-lg mb-2">
                      <span className="font-semibold text-foreground">
                        ${farm.raisedAmount.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        of ${farm.targetAmount.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={farm.fundingProgress} className="h-4 rounded-full" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-bold text-primary">
                      {farm.fundingProgress}%
                    </span>
                    <span className="text-muted-foreground">
                      ${(farm.targetAmount - farm.raisedAmount).toLocaleString()} remaining
                    </span>
                  </div>
                </div>
              </FadeInUp>

              {/* ROI Projection Chart */}
              <FadeInUp delay={0.2}>
                <div className="glass-heavy rounded-3xl p-6 md:p-8">
                  <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    ROI Growth Projection
                  </h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={roiProjectionData}>
                        <defs>
                          <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="projected"
                          stroke="hsl(var(--primary))"
                          strokeWidth={3}
                          fill="url(#colorProjected)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Projected growth based on historical performance and market analysis
                  </p>
                </div>
              </FadeInUp>

              {/* Timeline */}
              <FadeInUp delay={0.3}>
                <div className="glass-heavy rounded-3xl p-6 md:p-8">
                  <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Project Timeline
                  </h2>
                  <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

                    <div className="space-y-6">
                      {milestones.map((milestone, index) => (
                        <div key={milestone.phase} className="relative flex items-start gap-4 pl-12">
                          {/* Dot */}
                          <div
                            className={cn(
                              "absolute left-2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                              milestone.status === "completed" &&
                                "bg-primary border-primary",
                              milestone.status === "active" &&
                                "bg-accent border-accent animate-pulse",
                              milestone.status === "upcoming" &&
                                "bg-background border-muted-foreground"
                            )}
                          >
                            {milestone.status === "completed" && (
                              <CheckCircle className="w-3 h-3 text-primary-foreground" />
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3
                                className={cn(
                                  "font-semibold",
                                  milestone.status === "completed" && "text-foreground",
                                  milestone.status === "active" && "text-accent",
                                  milestone.status === "upcoming" && "text-muted-foreground"
                                )}
                              >
                                {milestone.phase}
                              </h3>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs",
                                  milestone.status === "active" && "border-accent text-accent"
                                )}
                              >
                                {milestone.date}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInUp>

              {/* Risk Assessment */}
              <FadeInUp delay={0.4}>
                <div className="glass-heavy rounded-3xl p-6 md:p-8">
                  <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Risk Assessment
                  </h2>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-foreground">Market Risk</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Low - Established export markets
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-500" />
                        <span className="font-medium text-foreground">Weather Risk</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Medium - Irrigation systems
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-foreground">Operational Risk</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Low - Experienced team
                      </div>
                    </div>
                  </div>

                  {/* Risk Meter */}
                  <div className="p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">Overall Risk Level</span>
                      <Badge
                        className={cn(
                          "capitalize",
                          farm.riskLevel === "low" && "bg-green-500",
                          farm.riskLevel === "medium" && "bg-yellow-500",
                          farm.riskLevel === "high" && "bg-red-500"
                        )}
                      >
                        {farm.riskLevel}
                      </Badge>
                    </div>
                    <div className="h-3 rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 relative">
                      <div
                        className={cn(
                          "absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-foreground shadow-lg",
                          farm.riskLevel === "low" && "left-[15%]",
                          farm.riskLevel === "medium" && "left-[50%]",
                          farm.riskLevel === "high" && "left-[85%]"
                        )}
                      />
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Farmer Profile */}
              <FadeInUp delay={0.1}>
                <div className="glass-heavy rounded-3xl p-6 sticky top-28">
                  <h2 className="text-lg font-bold text-foreground mb-4">Farmer Profile</h2>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-primary/20">
                      <Image
                        src={farm.farmerImage || "/placeholder.svg"}
                        alt={farm.farmerName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{farm.farmerName}</div>
                      <div className="text-sm text-muted-foreground">Farm Manager</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">Verified</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Location Map Placeholder */}
                  <div className="relative h-32 rounded-xl overflow-hidden mb-4 bg-muted">
                    <Image
                      src={`https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400`}
                      alt="Location"
                      fill
                      className="object-cover opacity-70"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="glass rounded-full px-4 py-2 text-sm font-medium">
                        <MapPin className="w-4 h-4 inline mr-1" />
                        {farm.location}
                      </div>
                    </div>
                  </div>

                  {/* Investment Calculator */}
                  <div className="border-t border-border/50 pt-4 mt-4">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-primary" />
                      Investment Calculator
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">
                          Investment Amount: ${investmentAmount.toLocaleString()}
                        </label>
                        <Slider
                          value={[investmentAmount]}
                          onValueChange={([val]) => setInvestmentAmount(val)}
                          min={1000}
                          max={50000}
                          step={1000}
                          className="mb-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>$1,000</span>
                          <span>$50,000</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-primary/5 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Principal</span>
                          <span className="font-medium text-foreground">
                            ${investmentAmount.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Est. Returns</span>
                          <span className="font-medium text-primary">
                            +${projectedReturns.toLocaleString()}
                          </span>
                        </div>
                        <div className="border-t border-border/50 pt-2 flex justify-between">
                          <span className="font-semibold text-foreground">Total Return</span>
                          <span className="font-bold text-lg text-primary">
                            ${totalReturn.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <Dialog open={isInvestModalOpen} onOpenChange={setIsInvestModalOpen}>
                        <DialogTrigger asChild>
                          <Button className="w-full rounded-xl h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground pulse-glow">
                            Invest Now
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="glass-heavy border-border/50">
                          <DialogHeader>
                            <DialogTitle className="text-xl">Confirm Investment</DialogTitle>
                            <DialogDescription>
                              You are about to invest in {farm.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="p-4 rounded-xl bg-muted/50">
                              <div className="flex justify-between mb-2">
                                <span>Investment Amount</span>
                                <span className="font-bold">
                                  ${investmentAmount.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between mb-2">
                                <span>Expected ROI</span>
                                <span className="text-primary font-bold">{farm.expectedROI}%</span>
                              </div>
                              <div className="flex justify-between mb-2">
                                <span>Duration</span>
                                <span>{farm.duration} months</span>
                              </div>
                              <div className="flex justify-between pt-2 border-t border-border/50">
                                <span className="font-semibold">Projected Return</span>
                                <span className="font-bold text-primary">
                                  ${totalReturn.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            <Button
                              className="w-full rounded-xl h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                              onClick={() => {
                                setIsInvestModalOpen(false);
                                alert("Investment confirmed! (Demo)");
                              }}
                            >
                              Confirm Investment
                            </Button>
                            <p className="text-xs text-muted-foreground text-center">
                              By confirming, you agree to our terms and conditions.
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <p className="text-xs text-muted-foreground text-center">
                        Min. investment: $1,000 | No fees
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
