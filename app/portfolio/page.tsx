"use client";

import { useState } from "react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  currentUser,
  investments,
  farms,
  assetAllocationData,
  portfolioGrowthData,
} from "@/lib/mock-data";
import { FadeInUp, AnimatedCounter, TiltCard } from "@/components/ui/animated";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  DollarSign,
  PieChartIcon,
  BarChart3,
  Activity,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export default function PortfolioPage() {
  const [selectedView, setSelectedView] = useState<"table" | "cards">("table");

  // Calculate portfolio metrics
  const totalValue = investments.reduce((sum, inv) => sum + inv.amount + inv.returns, 0);
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalReturns = investments.reduce((sum, inv) => sum + inv.returns, 0);
  const avgROI = investments.reduce((sum, inv) => sum + inv.roi, 0) / investments.length;

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-28 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute top-20 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeInUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <Badge variant="outline" className="mb-4 px-4 py-1.5 text-primary border-primary/30">
                  Portfolio
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Investment<br />
                  <span className="text-gradient font-serif italic">Portfolio</span>
                </h1>
                <p className="text-muted-foreground">
                  Track and manage your agricultural investments
                </p>
              </div>
              <div className="flex gap-3">
                <Link href="/marketplace">
                  <Button className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
                    Add Investment
                  </Button>
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-4">
            <FadeInUp delay={0}>
              <div className="glass-heavy rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">Total Invested</span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  $<AnimatedCounter end={totalInvested} />
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.05}>
              <div className="glass-heavy rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">Portfolio Value</span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  $<AnimatedCounter end={totalValue} />
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <div className="glass-heavy rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="text-sm text-muted-foreground">Total Returns</span>
                </div>
                <p className="text-2xl font-bold text-primary">
                  +$<AnimatedCounter end={totalReturns} />
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div className="glass-heavy rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">Average ROI</span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  <AnimatedCounter end={avgROI} decimals={1} suffix="%" />
                </p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Charts Row */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Asset Allocation Pie Chart */}
            <FadeInUp delay={0.2}>
              <div className="glass-heavy rounded-3xl p-6">
                <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5 text-primary" />
                  Asset Allocation
                </h2>
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-48 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={assetAllocationData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {assetAllocationData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                          }}
                          formatter={(value: number) => [`${value.toFixed(1)}%`, "Allocation"]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1 space-y-3">
                    {assetAllocationData.map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <span className="text-sm text-foreground">{item.name}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-semibold text-foreground">
                            {item.value.toFixed(1)}%
                          </span>
                          <span className="text-xs text-muted-foreground ml-2">
                            ${item.amount.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInUp>

            {/* Individual Farm Performance */}
            <FadeInUp delay={0.25}>
              <div className="glass-heavy rounded-3xl p-6">
                <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Farm Performance
                </h2>
                <div className="space-y-4">
                  {investments.map((investment) => {
                    const farm = farms.find((f) => f.id === investment.farmId);
                    const growthPercent = (investment.returns / investment.amount) * 100;
                    const isPositive = growthPercent > 0;

                    return (
                      <Link key={investment.id} href={`/project/${investment.farmId}`}>
                        <div className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {investment.farmName}
                            </span>
                            <Badge
                              className={cn(
                                "text-xs",
                                isPositive
                                  ? "bg-green-500/10 text-green-500"
                                  : "bg-red-500/10 text-red-500"
                              )}
                            >
                              {isPositive ? "+" : ""}
                              {growthPercent.toFixed(1)}%
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                              ${investment.amount.toLocaleString()} invested
                            </span>
                            <span className="text-primary font-medium">
                              +${investment.returns.toLocaleString()}
                            </span>
                          </div>
                          <Progress
                            value={growthPercent}
                            className="h-1.5 mt-2"
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Investments Table */}
      <section className="py-8 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <FadeInUp delay={0.3}>
            <div className="glass-heavy rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">All Investments</h2>
                <div className="flex gap-2">
                  <Button
                    variant={selectedView === "table" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedView("table")}
                    className="rounded-lg"
                  >
                    Table
                  </Button>
                  <Button
                    variant={selectedView === "cards" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedView("cards")}
                    className="rounded-lg"
                  >
                    Cards
                  </Button>
                </div>
              </div>

              {selectedView === "table" ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border/50">
                        <TableHead>Farm</TableHead>
                        <TableHead>Invested</TableHead>
                        <TableHead>Returns</TableHead>
                        <TableHead>ROI</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {investments.map((investment) => (
                        <TableRow key={investment.id} className="border-border/50">
                          <TableCell className="font-medium">{investment.farmName}</TableCell>
                          <TableCell>${investment.amount.toLocaleString()}</TableCell>
                          <TableCell className="text-primary">
                            +${investment.returns.toLocaleString()}
                          </TableCell>
                          <TableCell>{investment.roi}%</TableCell>
                          <TableCell>
                            <Badge
                              className={cn(
                                "capitalize",
                                investment.status === "active" && "bg-green-500/10 text-green-500",
                                investment.status === "matured" && "bg-blue-500/10 text-blue-500",
                                investment.status === "pending" && "bg-yellow-500/10 text-yellow-500"
                              )}
                            >
                              {investment.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(investment.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </TableCell>
                          <TableCell>
                            <Link href={`/project/${investment.farmId}`}>
                              <Button variant="ghost" size="icon" className="rounded-lg">
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {investments.map((investment) => {
                    const farm = farms.find((f) => f.id === investment.farmId);
                    return (
                      <Link key={investment.id} href={`/project/${investment.farmId}`}>
                        <TiltCard>
                          <div className="p-5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors h-full">
                            <div className="flex items-center justify-between mb-3">
                              <Badge
                                className={cn(
                                  "capitalize",
                                  investment.status === "active" && "bg-green-500/10 text-green-500",
                                  investment.status === "matured" && "bg-blue-500/10 text-blue-500",
                                  investment.status === "pending" && "bg-yellow-500/10 text-yellow-500"
                                )}
                              >
                                {investment.status}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(investment.date).toLocaleDateString("en-US", {
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                            <h3 className="font-bold text-foreground mb-3">{investment.farmName}</h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Invested</p>
                                <p className="font-semibold text-foreground">
                                  ${investment.amount.toLocaleString()}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Returns</p>
                                <p className="font-semibold text-primary">
                                  +${investment.returns.toLocaleString()}
                                </p>
                              </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">ROI</span>
                              <span className="text-lg font-bold text-primary">
                                {investment.roi}%
                              </span>
                            </div>
                          </div>
                        </TiltCard>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </FadeInUp>
        </div>
      </section>

      <Footer />
    </main>
  );
}
