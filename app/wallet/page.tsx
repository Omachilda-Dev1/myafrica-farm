"use client";

import { useState } from "react";
import { transactions as sharedTransactions, currentUser } from "@/lib/mock-data";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  FadeIn,
  SlideIn,
  ScaleIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from "@/components/ui/animated";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Send,
  Download,
  CreditCard,
  Building2,
  Clock,
  PieChart,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Copy,
  QrCode,
  Shield,
  TrendingUp,
  Banknote,
  RefreshCw,
} from "lucide-react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};
const typeMap = { deposit: "deposit", investment: "investment", return: "dividend", withdrawal: "withdrawal" } as const;

// The same transactions the dashboard lists, newest first
const transactions = [...sharedTransactions]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((t) => ({
    id: t.id,
    type: typeMap[t.type],
    amount: t.type === "investment" || t.type === "withdrawal" ? -t.amount : t.amount,
    status: t.status,
    date: formatDate(t.date),
    description: t.description,
  }));

const paymentMethods = [
  {
    id: "pm1",
    type: "bank",
    name: "Bank account",
    last4: "4532",
    default: true,
  },
  {
    id: "pm2",
    type: "card",
    name: "Debit card",
    last4: "8923",
    default: false,
  },
];

const walletStats = [
  { label: "Available balance", value: currentUser.walletBalance, icon: Wallet },
  { label: "Total invested", value: currentUser.totalInvested, icon: TrendingUp },
  { label: "Returns paid", value: currentUser.totalReturns, icon: Banknote },
  { label: "Portfolio value", value: currentUser.portfolioValue, icon: PieChart },
];

export default function WalletPage() {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("pm1");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-primary" />;
      case "pending":
        return <Clock className="w-4 h-4 text-chart-1" />;
      case "failed":
        return <XCircle className="w-4 h-4 text-destructive" />;
      default:
        return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="w-4 h-4 text-primary" />;
      case "withdrawal":
        return <ArrowUpRight className="w-4 h-4 text-destructive" />;
      case "investment":
        return <TrendingUp className="w-4 h-4 text-chart-1" />;
      case "dividend":
        return <Banknote className="w-4 h-4 text-primary" />;
      case "refund":
        return <RefreshCw className="w-4 h-4 text-muted-foreground" />;
      default:
        return <Wallet className="w-4 h-4" />;
    }
  };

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
                  Wallet
                </h1>
                <p className="text-muted-foreground">
                  Add money, withdraw it, and see every payment. Withdrawals reach your bank in 2 to 3 business days.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Plus className="w-4 h-4 mr-2" />
                      Add funds
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-heavy">
                    <DialogHeader>
                      <DialogTitle>Add funds</DialogTitle>
                      <DialogDescription>
                        Deposit funds to your investment wallet
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label>Amount (USD)</Label>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          value={depositAmount}
                          onChange={(e) => setDepositAmount(e.target.value)}
                          className="glass"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Payment method</Label>
                        <Select
                          value={selectedMethod}
                          onValueChange={setSelectedMethod}
                        >
                          <SelectTrigger className="glass">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {paymentMethods.map((method) => (
                              <SelectItem key={method.id} value={method.id}>
                                <div className="flex items-center gap-2">
                                  {method.type === "bank" ? (
                                    <Building2 className="w-4 h-4" />
                                  ) : (
                                    <CreditCard className="w-4 h-4" />
                                  )}
                                  {method.name} ****{method.last4}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {[100, 500, 1000, 5000].map((amount) => (
                          <Button
                            key={amount}
                            variant="outline"
                            className="glass bg-transparent"
                            onClick={() => setDepositAmount(amount.toString())}
                          >
                            ${amount}
                          </Button>
                        ))}
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Plus className="w-4 h-4 mr-2" />
                        Deposit funds
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="glass bg-transparent">
                      <Send className="w-4 h-4 mr-2" />
                      Withdraw
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-heavy">
                    <DialogHeader>
                      <DialogTitle>Withdraw funds</DialogTitle>
                      <DialogDescription>
                        Transfer funds to your bank account
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div className="p-4 rounded-xl bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">
                          Available balance
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          $24,650.00
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label>Amount (USD)</Label>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(e.target.value)}
                          className="glass"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Destination</Label>
                        <Select defaultValue="pm1">
                          <SelectTrigger className="glass">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {paymentMethods
                              .filter((m) => m.type === "bank")
                              .map((method) => (
                                <SelectItem key={method.id} value={method.id}>
                                  <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4" />
                                    {method.name} ****{method.last4}
                                  </div>
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-chart-1 mt-0.5" />
                          <p className="text-sm text-muted-foreground">
                            Withdrawals typically process within 2-3 business
                            days.
                          </p>
                        </div>
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Send className="w-4 h-4 mr-2" />
                        Request withdrawal
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </FadeIn>

          {/* Wallet Stats */}
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {walletStats.map((stat, index) => (
              <StaggerItem key={stat.label}>
                <Card className="glass-heavy overflow-hidden">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 rounded-xl bg-primary/10">
                        <stat.icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-1">
                      $<AnimatedCounter value={stat.value} />
                    </div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Transactions */}
            <SlideIn direction="left" className="lg:col-span-2">
              <Card className="glass-heavy">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">
                      Recent transactions
                    </CardTitle>
                    <Button variant="ghost" size="sm" className="text-primary">
                      See all
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {transactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-2 rounded-xl bg-background">
                            {getTypeIcon(tx.type)}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {tx.description}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{tx.date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p
                              className={`font-semibold ${
                                tx.amount > 0
                                  ? "text-primary"
                                  : "text-foreground"
                              }`}
                            >
                              {tx.amount > 0 ? "+" : ""}
                              ${Math.abs(tx.amount).toLocaleString()}
                            </p>
                            <div className="flex items-center gap-1 justify-end">
                              {getStatusIcon(tx.status)}
                              <span className="text-xs text-muted-foreground capitalize">
                                {tx.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </SlideIn>

            {/* Payment Methods & Quick Actions */}
            <SlideIn direction="right" className="space-y-6">
              {/* Payment Methods */}
              <Card className="glass-heavy">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">
                      Payment methods
                    </CardTitle>
                    <Button variant="ghost" size="sm" className="text-primary">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-background">
                          {method.type === "bank" ? (
                            <Building2 className="w-5 h-5 text-primary" />
                          ) : (
                            <CreditCard className="w-5 h-5 text-chart-1" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {method.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            ****{method.last4}
                          </p>
                        </div>
                      </div>
                      {method.default && (
                        <Badge variant="secondary" className="text-xs">
                          Default
                        </Badge>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-heavy">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    Shortcuts
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="glass h-auto py-4 flex-col gap-2 bg-transparent"
                  >
                    <QrCode className="w-5 h-5 text-primary" />
                    <span className="text-xs">QR code</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="glass h-auto py-4 flex-col gap-2 bg-transparent"
                  >
                    <Copy className="w-5 h-5 text-primary" />
                    <span className="text-xs">Copy ID</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="glass h-auto py-4 flex-col gap-2 bg-transparent"
                  >
                    <Download className="w-5 h-5 text-primary" />
                    <span className="text-xs">Statement</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="glass h-auto py-4 flex-col gap-2 bg-transparent"
                  >
                    <Shield className="w-5 h-5 text-primary" />
                    <span className="text-xs">Security</span>
                  </Button>
                </CardContent>
              </Card>
            </SlideIn>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
