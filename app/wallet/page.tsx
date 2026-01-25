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

const transactions = [
  {
    id: "TXN001",
    type: "deposit",
    amount: 5000,
    currency: "USD",
    status: "completed",
    date: "2024-01-15",
    description: "Bank Transfer",
    reference: "DEP-2024-001",
  },
  {
    id: "TXN002",
    type: "investment",
    amount: -2500,
    currency: "USD",
    status: "completed",
    date: "2024-01-14",
    description: "Kilimanjaro Coffee Estate",
    reference: "INV-2024-045",
  },
  {
    id: "TXN003",
    type: "dividend",
    amount: 450,
    currency: "USD",
    status: "completed",
    date: "2024-01-12",
    description: "Q4 Dividend - Ethiopian Arabica",
    reference: "DIV-2024-012",
  },
  {
    id: "TXN004",
    type: "withdrawal",
    amount: -1000,
    currency: "USD",
    status: "pending",
    date: "2024-01-10",
    description: "Bank Withdrawal",
    reference: "WTH-2024-008",
  },
  {
    id: "TXN005",
    type: "investment",
    amount: -3500,
    currency: "USD",
    status: "completed",
    date: "2024-01-08",
    description: "Ghana Cocoa Collective",
    reference: "INV-2024-044",
  },
  {
    id: "TXN006",
    type: "refund",
    amount: 250,
    currency: "USD",
    status: "completed",
    date: "2024-01-05",
    description: "Investment Adjustment",
    reference: "REF-2024-003",
  },
];

const paymentMethods = [
  {
    id: "pm1",
    type: "bank",
    name: "Chase Bank",
    last4: "4532",
    default: true,
  },
  {
    id: "pm2",
    type: "card",
    name: "Visa",
    last4: "8923",
    default: false,
  },
];

const walletStats = [
  {
    label: "Available Balance",
    value: 24650,
    icon: Wallet,
    trend: "+12.5%",
    positive: true,
  },
  {
    label: "Total Invested",
    value: 85000,
    icon: TrendingUp,
    trend: "+8.3%",
    positive: true,
  },
  {
    label: "Pending",
    value: 1000,
    icon: Clock,
    trend: "Processing",
    positive: null,
  },
  {
    label: "Total Earnings",
    value: 15450,
    icon: Banknote,
    trend: "+24.2%",
    positive: true,
  },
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
        return <Clock className="w-4 h-4 text-accent" />;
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
        return <TrendingUp className="w-4 h-4 text-accent" />;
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

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Wallet
                </h1>
                <p className="text-muted-foreground">
                  Manage your funds and transactions
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Funds
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-heavy">
                    <DialogHeader>
                      <DialogTitle>Add Funds</DialogTitle>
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
                        <Label>Payment Method</Label>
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
                        Deposit Funds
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
                      <DialogTitle>Withdraw Funds</DialogTitle>
                      <DialogDescription>
                        Transfer funds to your bank account
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div className="p-4 rounded-xl bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">
                          Available Balance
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
                          <AlertCircle className="w-4 h-4 text-accent mt-0.5" />
                          <p className="text-sm text-muted-foreground">
                            Withdrawals typically process within 2-3 business
                            days.
                          </p>
                        </div>
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Send className="w-4 h-4 mr-2" />
                        Request Withdrawal
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </FadeIn>

          {/* Wallet Stats */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {walletStats.map((stat, index) => (
              <StaggerItem key={stat.label}>
                <Card className="glass-heavy card-tilt overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 rounded-xl bg-primary/10">
                        <stat.icon className="w-5 h-5 text-primary" />
                      </div>
                      {stat.positive !== null && (
                        <Badge
                          variant={stat.positive ? "default" : "destructive"}
                          className="text-xs"
                        >
                          {stat.trend}
                        </Badge>
                      )}
                      {stat.positive === null && (
                        <Badge variant="secondary" className="text-xs">
                          {stat.trend}
                        </Badge>
                      )}
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-1">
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
                      Recent Transactions
                    </CardTitle>
                    <Button variant="ghost" size="sm" className="text-primary">
                      View All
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
                              <span>|</span>
                              <span>{tx.reference}</span>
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
                      Payment Methods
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
                            <CreditCard className="w-5 h-5 text-accent" />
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
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="glass h-auto py-4 flex-col gap-2 bg-transparent"
                  >
                    <QrCode className="w-5 h-5 text-primary" />
                    <span className="text-xs">QR Code</span>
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

              {/* Security Notice */}
              <Card className="glass-heavy border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">
                        Bank-Level Security
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Your funds are protected with 256-bit encryption and
                        multi-factor authentication.
                      </p>
                    </div>
                  </div>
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
