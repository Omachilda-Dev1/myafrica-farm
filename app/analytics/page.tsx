"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  FadeIn,
  SlideIn,
  ScaleIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  ParallaxSection,
} from "@/components/ui/animated";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  Filter,
  Globe,
  Leaf,
  DollarSign,
  Users,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart as RePieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const performanceData = [
  { month: "Jan", portfolio: 45000, market: 42000, benchmark: 44000 },
  { month: "Feb", portfolio: 52000, market: 48000, benchmark: 49000 },
  { month: "Mar", portfolio: 48000, market: 45000, benchmark: 46000 },
  { month: "Apr", portfolio: 61000, market: 52000, benchmark: 54000 },
  { month: "May", portfolio: 55000, market: 50000, benchmark: 51000 },
  { month: "Jun", portfolio: 67000, market: 58000, benchmark: 60000 },
  { month: "Jul", portfolio: 72000, market: 62000, benchmark: 65000 },
  { month: "Aug", portfolio: 85000, market: 70000, benchmark: 73000 },
  { month: "Sep", portfolio: 78000, market: 68000, benchmark: 70000 },
  { month: "Oct", portfolio: 92000, market: 75000, benchmark: 78000 },
  { month: "Nov", portfolio: 98000, market: 80000, benchmark: 83000 },
  { month: "Dec", portfolio: 124650, market: 95000, benchmark: 98000 },
];

const allocationData = [
  { name: "Coffee", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Avocado", value: 25, color: "hsl(var(--chart-2))" },
  { name: "Tea", value: 20, color: "hsl(var(--chart-3))" },
  { name: "Macadamia", value: 12, color: "hsl(var(--chart-4))" },
  { name: "Vanilla", value: 8, color: "hsl(var(--chart-5))" },
];

const regionData = [
  { name: "Kenya", value: 40, color: "hsl(var(--chart-1))" },
  { name: "Ethiopia", value: 25, color: "hsl(var(--chart-2))" },
  { name: "Ghana", value: 20, color: "hsl(var(--chart-3))" },
  { name: "Tanzania", value: 15, color: "hsl(var(--chart-4))" },
];

const monthlyReturns = [
  { month: "Jan", return: 2.4 },
  { month: "Feb", return: 3.1 },
  { month: "Mar", return: -1.5 },
  { month: "Apr", return: 4.2 },
  { month: "May", return: 1.8 },
  { month: "Jun", return: 3.6 },
  { month: "Jul", return: 2.9 },
  { month: "Aug", return: 5.1 },
  { month: "Sep", return: -2.1 },
  { month: "Oct", return: 4.8 },
  { month: "Nov", return: 3.2 },
  { month: "Dec", return: 6.5 },
];

const riskMetrics = [
  { metric: "Volatility", value: 65, fullMark: 100 },
  { metric: "Liquidity", value: 78, fullMark: 100 },
  { metric: "Diversification", value: 85, fullMark: 100 },
  { metric: "ESG Score", value: 92, fullMark: 100 },
  { metric: "Risk-Adjusted Return", value: 88, fullMark: 100 },
  { metric: "Market Correlation", value: 45, fullMark: 100 },
];

const kpis = [
  {
    label: "Total Return",
    value: 34.2,
    suffix: "%",
    change: 8.5,
    positive: true,
    icon: TrendingUp,
  },
  {
    label: "Annual Yield",
    value: 18.5,
    suffix: "%",
    change: 2.3,
    positive: true,
    icon: BarChart3,
  },
  {
    label: "Sharpe Ratio",
    value: 1.85,
    suffix: "",
    change: 0.12,
    positive: true,
    icon: LineChart,
  },
  {
    label: "Max Drawdown",
    value: -8.2,
    suffix: "%",
    change: 1.5,
    positive: true,
    icon: TrendingDown,
  },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("1y");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Portfolio Analytics
                </h1>
                <p className="text-muted-foreground">
                  Deep insights into your agricultural investments
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-32 glass">
                    <Calendar className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1m">1 Month</SelectItem>
                    <SelectItem value="3m">3 Months</SelectItem>
                    <SelectItem value="6m">6 Months</SelectItem>
                    <SelectItem value="1y">1 Year</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="glass bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* KPI Cards */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {kpis.map((kpi, index) => (
              <StaggerItem key={kpi.label}>
                <Card className="glass-heavy card-tilt overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 rounded-xl bg-primary/10">
                        <kpi.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Badge
                        variant={kpi.positive ? "default" : "destructive"}
                        className="text-xs"
                      >
                        {kpi.positive ? (
                          <ArrowUpRight className="w-3 h-3 mr-1" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3 mr-1" />
                        )}
                        {Math.abs(kpi.change)}
                        {kpi.suffix || "%"}
                      </Badge>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-1">
                      <AnimatedCounter
                        value={kpi.value}
                        decimals={kpi.suffix === "%" ? 1 : 2}
                      />
                      {kpi.suffix}
                    </div>
                    <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Main Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Performance Chart */}
            <SlideIn direction="left" className="lg:col-span-2">
              <Card className="glass-heavy h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">
                      Performance Comparison
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-muted-foreground">Portfolio</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-accent" />
                        <span className="text-muted-foreground">Market</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={performanceData}>
                        <defs>
                          <linearGradient
                            id="portfolioGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="hsl(var(--primary))"
                              stopOpacity={0.4}
                            />
                            <stop
                              offset="95%"
                              stopColor="hsl(var(--primary))"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="marketGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="hsl(var(--accent))"
                              stopOpacity={0.4}
                            />
                            <stop
                              offset="95%"
                              stopColor="hsl(var(--accent))"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="month"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                          tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                          }}
                          formatter={(value: number) => [
                            `$${value.toLocaleString()}`,
                          ]}
                        />
                        <Area
                          type="monotone"
                          dataKey="portfolio"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          fill="url(#portfolioGradient)"
                        />
                        <Area
                          type="monotone"
                          dataKey="market"
                          stroke="hsl(var(--accent))"
                          strokeWidth={2}
                          fill="url(#marketGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </SlideIn>

            {/* Risk Radar */}
            <SlideIn direction="right">
              <Card className="glass-heavy h-full">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    Risk Profile
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={riskMetrics}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis
                          dataKey="metric"
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                        />
                        <PolarRadiusAxis
                          angle={30}
                          domain={[0, 100]}
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                        />
                        <Radar
                          name="Score"
                          dataKey="value"
                          stroke="hsl(var(--primary))"
                          fill="hsl(var(--primary))"
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </SlideIn>
          </div>

          {/* Allocation & Monthly Returns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Crop Allocation */}
            <ScaleIn>
              <Card className="glass-heavy">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">
                      Crop Allocation
                    </CardTitle>
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="h-64 w-full md:w-1/2">
                      <ResponsiveContainer width="100%" height="100%">
                        <RePieChart>
                          <Pie
                            data={allocationData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {allocationData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "12px",
                            }}
                          />
                        </RePieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex-1 space-y-3">
                      {allocationData.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm font-medium text-foreground">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {item.value}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScaleIn>

            {/* Monthly Returns */}
            <ScaleIn delay={0.1}>
              <Card className="glass-heavy">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">
                      Monthly Returns
                    </CardTitle>
                    <BarChart3 className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyReturns}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="month"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                          }}
                          formatter={(value: number) => [`${value}%`, "Return"]}
                        />
                        <Bar
                          dataKey="return"
                          radius={[4, 4, 0, 0]}
                          fill="hsl(var(--primary))"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </ScaleIn>
          </div>

          {/* Regional Distribution */}
          <FadeIn>
            <Card className="glass-heavy">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">
                    Regional Distribution
                  </CardTitle>
                  <Globe className="w-5 h-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {regionData.map((region) => (
                    <div
                      key={region.name}
                      className="p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors duration-300"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-foreground">
                          {region.name}
                        </span>
                        <span
                          className="text-lg font-bold"
                          style={{ color: region.color }}
                        >
                          {region.value}%
                        </span>
                      </div>
                      <div className="h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${region.value}%`,
                            backgroundColor: region.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </main>

      <Footer />
    </div>
  );
}
