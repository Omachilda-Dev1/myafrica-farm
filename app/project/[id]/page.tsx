"use client";

import { useState, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { farms } from "@/lib/mock-data";
import { FadeInUp, AnimatedCounter, TiltCard } from "@/components/ui/animated";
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
  { phase: "Seed planting", date: "Mar 2024", status: "completed" },
  { phase: "Growth phase", date: "Jun 2024", status: "completed" },
  { phase: "Harvest prep", date: "Sep 2024", status: "active" },
  { phase: "First harvest", date: "Dec 2024", status: "upcoming" },
  { phase: "Distribution", date: "Feb 2025", status: "upcoming" },
  { phase: "Returns payout", date: "Apr 2025", status: "upcoming" },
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
      <main id="main" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium tracking-tight mb-4">Farm not found</h1>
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
    <main id="main" className="min-h-screen">
      <Navigation />

      {/* Farm photograph */}
      <section className="relative pt-16">
        <div className="h-[50vh] md:h-[60vh] relative">
          <Image
            src={farm.images[0]}
            alt={`${farm.cropType} at ${farm.name}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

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
                "border-transparent bg-white text-[#232323] text-sm px-4 py-1.5"
              )}
            >
              {farm.riskLevel.charAt(0).toUpperCase() + farm.riskLevel.slice(1)} risk
            </Badge>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative pt-10 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title Card */}
              <FadeInUp>
                <div className="glass-heavy rounded-3xl p-6 md:p-8">
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <MapPin className="w-5 h-5" />
                    {farm.location}, {farm.country}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-foreground mb-4">
                    {farm.name}
                  </h1>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {farm.description}
                  </p>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    <div className="text-center p-4 rounded-xl bg-muted">
                      <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {farm.expectedROI}%
                      </div>
                      <div className="text-sm text-muted-foreground">Expected ROI</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-muted">
                      <Clock className="w-6 h-6 text-chart-1 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {farm.duration} mo
                      </div>
                      <div className="text-sm text-muted-foreground">Duration</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-muted">
                      <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {farm.investors}
                      </div>
                      <div className="text-sm text-muted-foreground">Investors</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-muted">
                      <Target className="w-6 h-6 text-chart-1 mx-auto mb-2" />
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
                  <h2 className="text-xl font-medium tracking-tight text-foreground mb-6 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Funding progress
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
                  <h2 className="text-xl font-medium tracking-tight text-foreground mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    ROI growth projection
                  </h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={roiProjectionData}>
                        <defs>
                          <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                        <YAxis stroke="var(--muted-foreground)" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "12px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="projected"
                          stroke="var(--chart-1)"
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
                  <h2 className="text-xl font-medium tracking-tight text-foreground mb-6 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Project timeline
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
                                "bg-accent border-accent",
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
                                  milestone.status === "active" && "text-chart-1",
                                  milestone.status === "upcoming" && "text-muted-foreground"
                                )}
                              >
                                {milestone.phase}
                              </h3>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs",
                                  milestone.status === "active" && "border-accent text-chart-1"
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
                  <h2 className="text-xl font-medium tracking-tight text-foreground mb-6 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Risk assessment
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-chart-1/10 border border-chart-1/20">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-chart-1" />
                        <span className="font-medium text-foreground">Market risk</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Low - Established export markets
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-700/10 border border-amber-700/20">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-5 h-5 text-amber-700" />
                        <span className="font-medium text-foreground">Weather risk</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Medium - Irrigation systems
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-chart-1/10 border border-chart-1/20">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-chart-1" />
                        <span className="font-medium text-foreground">Operational risk</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Low - Experienced team
                      </div>
                    </div>
                  </div>

                  {/* Risk Meter */}
                  <div className="p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-foreground">Overall risk level</span>
                      <span className="text-sm text-foreground">
                        {farm.riskLevel.charAt(0).toUpperCase() + farm.riskLevel.slice(1)}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                      {(["low", "medium", "high"] as const).map((level, i) => (
                        <div key={level}>
                          <div
                            className={cn(
                              "h-2 rounded-full",
                              i <= ["low", "medium", "high"].indexOf(farm.riskLevel) ? "bg-foreground" : "bg-border",
                            )}
                          />
                          <span className="mt-1.5 block text-xs text-muted-foreground capitalize">{level}</span>
                        </div>
                      ))}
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
                  <h2 className="text-lg font-medium tracking-tight text-foreground mb-4">Farmer profile</h2>
                  <div className="flex items-center gap-4 mb-4">
                    <div aria-hidden="true" className="flex w-16 h-16 shrink-0 items-center justify-center rounded-full bg-muted text-lg font-medium text-foreground">
                      {farm.farmerName.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{farm.farmerName}</div>
                      <div className="text-sm text-muted-foreground">Farm manager</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">Verified</Badge>
                      </div>
                    </div>
                  </div>

                  <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {farm.location}, {farm.country}
                  </p>

                  {/* Investment Calculator */}
                  <div className="border-t border-border/50 pt-4 mt-4">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-primary" />
                      Investment calculator
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">
                          Amount: ${investmentAmount.toLocaleString()}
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
                          <span className="text-muted-foreground">Expected return</span>
                          <span className="font-medium text-primary">
                            +${projectedReturns.toLocaleString()}
                          </span>
                        </div>
                        <div className="border-t border-border/50 pt-2 flex justify-between">
                          <span className="font-semibold text-foreground">Total return</span>
                          <span className="font-bold text-lg text-primary">
                            ${totalReturn.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <Dialog open={isInvestModalOpen} onOpenChange={setIsInvestModalOpen}>
                        <DialogTrigger asChild>
                          <Button className="w-full rounded-xl h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground pulse-glow">
                            Invest in this farm
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="glass-heavy border-border/50">
                          <DialogHeader>
                            <DialogTitle className="text-xl">Confirm investment</DialogTitle>
                            <DialogDescription>
                              You are about to invest in {farm.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="p-4 rounded-xl bg-muted/50">
                              <div className="flex justify-between mb-2">
                                <span>Investment amount</span>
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
                                <span className="font-semibold">Projected return</span>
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
                              Confirm investment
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
