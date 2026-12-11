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

// From the five investments on the portfolio page ($70,000 in total)
const allocationData = [
  { name: "Grapes", value: 35.7, color: "var(--chart-1)" },
  { name: "Coffee", value: 21.4, color: "var(--chart-2)" },
  { name: "Tea", value: 17.1, color: "var(--chart-3)" },
  { name: "Avocado", value: 14.3, color: "var(--chart-5)" },
  { name: "Citrus", value: 11.4, color: "var(--chart-4)" },
];

const regionData = [
  { name: "South Africa", value: 35.7, color: "var(--chart-1)" },
  { name: "Tanzania", value: 21.4, color: "var(--chart-2)" },
  { name: "Kenya", value: 17.1, color: "var(--chart-3)" },
  { name: "Ethiopia", value: 14.3, color: "var(--chart-5)" },
  { name: "Egypt", value: 11.4, color: "var(--chart-4)" },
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
  { metric: "Risk-adjusted", value: 88, fullMark: 100 },
  { metric: "Correlation", value: 45, fullMark: 100 },
];

const kpis = [
  {
    label: "Total return",
    value: 34.2,
    suffix: "%",
    change: 8.5,
    positive: true,
    icon: TrendingUp,
  },
  {
    label: "Annual yield",
    value: 18.5,
    suffix: "%",
    change: 2.3,
    positive: true,
    icon: BarChart3,
  },
  {
    label: "Sharpe ratio",
    value: 1.85,
    suffix: "",
    change: 0.12,
    positive: true,
    icon: LineChart,
  },
  {
    label: "Max drawdown",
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

      <main id="main" className="pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-foreground mb-2">
                  Returns by farm and crop
                </h1>
                <p className="text-muted-foreground">
                  How your money is spread and what each harvest has paid.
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
                    <SelectItem value="all">All time</SelectItem>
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
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {kpis.map((kpi, index) => (
              <StaggerItem key={kpi.label}>
                <Card className="glass-heavy overflow-hidden">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 rounded-xl bg-primary/10">
                        <kpi.icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-1">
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
                      Performance comparison
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-chart-1" />
                        <span className="text-muted-foreground">Portfolio</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-chart-5" />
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
                              stopColor="var(--chart-1)"
                              stopOpacity={0.4}
                            />
                            <stop
                              offset="95%"
                              stopColor="var(--chart-1)"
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
                              stopColor="var(--chart-5)"
                              stopOpacity={0.4}
                            />
                            <stop
                              offset="95%"
                              stopColor="var(--chart-5)"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="var(--border)"
                        />
                        <XAxis
                          dataKey="month"
                          stroke="var(--muted-foreground)"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="var(--muted-foreground)"
                          fontSize={12}
                          tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "12px",
                          }}
                          formatter={(value: number) => [
                            `$${value.toLocaleString()}`,
                          ]}
                        />
                        <Area
                          type="monotone"
                          dataKey="portfolio"
                          stroke="var(--chart-1)"
                          strokeWidth={2}
                          fill="url(#portfolioGradient)"
                        />
                        <Area
                          type="monotone"
                          dataKey="market"
                          stroke="var(--chart-5)"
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
                    Risk profile
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={riskMetrics} outerRadius="68%" margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
                        <PolarGrid stroke="var(--border)" />
                        <PolarAngleAxis
                          dataKey="metric"
                          tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                        />
                        <PolarRadiusAxis
                          angle={30}
                          domain={[0, 100]}
                          tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                        />
                        <Radar
                          name="Score"
                          dataKey="value"
                          stroke="var(--chart-1)"
                          fill="var(--chart-1)"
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
                      Crop allocation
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
                              backgroundColor: "var(--card)",
                              border: "1px solid var(--border)",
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
                      Monthly returns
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
                          stroke="var(--border)"
                        />
                        <XAxis
                          dataKey="month"
                          stroke="var(--muted-foreground)"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="var(--muted-foreground)"
                          fontSize={12}
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "12px",
                          }}
                          formatter={(value: number) => [`${value}%`, "Return"]}
                        />
                        <Bar
                          dataKey="return"
                          radius={[4, 4, 0, 0]}
                          fill="var(--chart-1)"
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
                    Regional distribution
                  </CardTitle>
                  <Globe className="w-5 h-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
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
                          className="text-lg font-medium text-foreground"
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
