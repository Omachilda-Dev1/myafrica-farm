"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  currentUser,
  investments,
  transactions,
  portfolioGrowthData,
  monthlyReturnsData,
} from "@/lib/mock-data";
import { FadeInUp, AnimatedCounter, TiltCard, GlowCard } from "@/components/ui/animated";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  BarChart,
  Bar,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  DollarSign,
  Calendar,
  Activity,
  Eye,
  EyeOff,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [showBalances, setShowBalances] = useState(true);

  const totalPortfolioGrowth =
    ((currentUser.portfolioValue - currentUser.totalInvested) / currentUser.totalInvested) * 100;

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-28 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeInUp>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Welcome back,{" "}
                  <span className="text-gradient">{currentUser.name.split(" ")[0]}</span>
                </h1>
                <p className="text-muted-foreground">
                  Here's your portfolio performance at a glance
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowBalances(!showBalances)}
                  className="rounded-xl"
                >
                  {showBalances ? (
                    <EyeOff className="w-4 h-4 mr-2" />
                  ) : (
                    <Eye className="w-4 h-4 mr-2" />
                  )}
                  {showBalances ? "Hide" : "Show"} Balances
                </Button>
                <Link href="/marketplace">
                  <Button className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
                    New Investment
                    <ArrowRight className="w-4 h-4 ml-2" />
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
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Invested */}
            <FadeInUp delay={0}>
              <TiltCard>
                <div className="glass-heavy rounded-2xl p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <PiggyBank className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="outline" className="text-xs">Lifetime</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Total Invested</p>
                  <p className="text-2xl md:text-3xl font-bold text-foreground">
                    {showBalances ? (
                      <>
                        $<AnimatedCounter end={currentUser.totalInvested} />
                      </>
                    ) : (
                      "••••••"
                    )}
                  </p>
                </div>
              </TiltCard>
            </FadeInUp>

            {/* Portfolio Value */}
            <FadeInUp delay={0.05}>
              <TiltCard>
                <div className="glass-heavy rounded-2xl p-6 h-full glow-border-emerald">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Wallet className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-1 text-green-500 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      +{totalPortfolioGrowth.toFixed(1)}%
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Portfolio Value</p>
                  <p className="text-2xl md:text-3xl font-bold text-foreground">
                    {showBalances ? (
                      <>
                        $<AnimatedCounter end={currentUser.portfolioValue} />
                      </>
                    ) : (
                      "••••••"
                    )}
                  </p>
                </div>
              </TiltCard>
            </FadeInUp>

            {/* Returns Earned */}
            <FadeInUp delay={0.1}>
              <TiltCard>
                <div className="glass-heavy rounded-2xl p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-accent" />
                    </div>
                    <Badge className="bg-green-500/10 text-green-500 border-0">
                      +19.3%
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Returns Earned</p>
                  <p className="text-2xl md:text-3xl font-bold text-primary">
                    {showBalances ? (
                      <>
                        +$<AnimatedCounter end={currentUser.totalReturns} />
                      </>
                    ) : (
                      "••••••"
                    )}
                  </p>
                </div>
              </TiltCard>
            </FadeInUp>

            {/* Active Investments */}
            <FadeInUp delay={0.15}>
              <TiltCard>
                <div className="glass-heavy rounded-2xl p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="outline" className="text-xs">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Active Investments</p>
                  <p className="text-2xl md:text-3xl font-bold text-foreground">
                    <AnimatedCounter end={currentUser.activeInvestments} />
                  </p>
                </div>
              </TiltCard>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Portfolio Growth Chart */}
            <FadeInUp delay={0.2}>
              <div className="glass-heavy rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Portfolio Growth</h2>
                    <p className="text-sm text-muted-foreground">Your investment performance over time</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="text-xs rounded-lg">1M</Button>
                    <Button variant="ghost" size="sm" className="text-xs rounded-lg">3M</Button>
                    <Button variant="secondary" size="sm" className="text-xs rounded-lg">YTD</Button>
                    <Button variant="ghost" size="sm" className="text-xs rounded-lg">1Y</Button>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={portfolioGrowthData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px",
                        }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, "Value"]}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        fill="url(#colorValue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </FadeInUp>

            {/* Monthly Returns Chart */}
            <FadeInUp delay={0.25}>
              <div className="glass-heavy rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Monthly Returns</h2>
                    <p className="text-sm text-muted-foreground">Your earnings breakdown by month</p>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyReturnsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px",
                        }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, "Returns"]}
                      />
                      <Bar
                        dataKey="returns"
                        fill="hsl(var(--accent))"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-8 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Active Investments List */}
            <div className="lg:col-span-2">
              <FadeInUp delay={0.3}>
                <div className="glass-heavy rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-foreground">Active Investments</h2>
                    <Link href="/portfolio">
                      <Button variant="ghost" size="sm" className="text-primary">
                        View All
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>

                  <div className="space-y-4">
                    {investments.slice(0, 4).map((investment, index) => (
                      <Link key={investment.id} href={`/project/${investment.farmId}`}>
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                            {investment.farmName.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                              {investment.farmName}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Invested: {showBalances ? `$${investment.amount.toLocaleString()}` : "••••"}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">
                              {showBalances ? `+$${investment.returns.toLocaleString()}` : "••••"}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {investment.roi}% ROI
                            </p>
                          </div>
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
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeInUp>
            </div>

            {/* Recent Transactions */}
            <FadeInUp delay={0.35}>
              <div className="glass-heavy rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-foreground">Recent Activity</h2>
                  <Link href="/wallet">
                    <Button variant="ghost" size="sm" className="text-primary">
                      View All
                    </Button>
                  </Link>
                </div>

                <div className="space-y-4">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center gap-3 pb-4 border-b border-border/50 last:border-0 last:pb-0"
                    >
                      <div
                        className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          transaction.type === "deposit" && "bg-green-500/10",
                          transaction.type === "withdrawal" && "bg-red-500/10",
                          transaction.type === "investment" && "bg-primary/10",
                          transaction.type === "return" && "bg-accent/10"
                        )}
                      >
                        {transaction.type === "deposit" && (
                          <ArrowDownRight className="w-5 h-5 text-green-500" />
                        )}
                        {transaction.type === "withdrawal" && (
                          <ArrowUpRight className="w-5 h-5 text-red-500" />
                        )}
                        {transaction.type === "investment" && (
                          <DollarSign className="w-5 h-5 text-primary" />
                        )}
                        {transaction.type === "return" && (
                          <TrendingUp className="w-5 h-5 text-accent" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <p
                        className={cn(
                          "font-semibold text-sm",
                          transaction.type === "deposit" && "text-green-500",
                          transaction.type === "withdrawal" && "text-red-500",
                          transaction.type === "investment" && "text-foreground",
                          transaction.type === "return" && "text-primary"
                        )}
                      >
                        {transaction.type === "withdrawal" || transaction.type === "investment"
                          ? "-"
                          : "+"}
                        ${showBalances ? transaction.amount.toLocaleString() : "••••"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
