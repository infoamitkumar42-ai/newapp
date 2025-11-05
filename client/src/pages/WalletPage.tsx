import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, ArrowUpRight, ArrowDownLeft, TrendingUp, CreditCard, Building2, Smartphone } from "lucide-react";

export default function WalletPage() {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const transactions = [
    { id: "1", type: "credit", amount: 150, description: "Tournament Win - Pro League Finals", date: "Dec 10, 2024", status: "completed" },
    { id: "2", type: "debit", amount: 25, description: "Entry Fee - Weekend Warriors", date: "Dec 9, 2024", status: "completed" },
    { id: "3", type: "credit", amount: 50, description: "Prize Distribution - Battle Cup", date: "Dec 7, 2024", status: "completed" },
    { id: "4", type: "debit", amount: 15, description: "Entry Fee - Speed Tournament", date: "Dec 5, 2024", status: "completed" },
    { id: "5", type: "credit", amount: 200, description: "Monthly Bonus Reward", date: "Dec 1, 2024", status: "completed" },
    { id: "6", type: "withdrawal", amount: 100, description: "Withdrawal to Bank Account", date: "Nov 28, 2024", status: "pending" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Wallet 💰</h1>
        <p className="text-muted-foreground">Manage your funds and transactions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2 p-8 backdrop-blur-xl bg-player-gradient/20 border-primary/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-player-gradient opacity-20 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-white/10">
                <DollarSign className="h-5 w-5" />
              </div>
              <p className="text-sm text-primary-foreground/80">Available Balance</p>
            </div>
            <p className="text-5xl font-bold font-mono mb-6">$450.00</p>
            <div className="flex gap-3">
              <Button className="bg-white text-primary hover:bg-white/90" data-testid="button-deposit">
                <ArrowDownLeft className="h-4 w-4 mr-2" />
                Deposit
              </Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10" data-testid="button-withdraw">
                <ArrowUpRight className="h-4 w-4 mr-2" />
                Withdraw
              </Button>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-green-500/20">
                <TrendingUp className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Earnings</p>
                <p className="text-2xl font-bold font-mono">$1,240</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/20">
                <DollarSign className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold font-mono">$100</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="backdrop-blur-xl bg-white/5 border-white/10 overflow-hidden mb-8">
        <Tabs defaultValue="all" className="w-full">
          <div className="border-b border-white/10 p-4">
            <TabsList className="grid w-full md:w-auto grid-cols-3 md:inline-grid bg-white/5">
              <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
              <TabsTrigger value="deposit" data-testid="tab-deposit">Deposits</TabsTrigger>
              <TabsTrigger value="withdraw" data-testid="tab-withdraw">Withdrawals</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="m-0">
            <div className="divide-y divide-white/5">
              {transactions.map((transaction, i) => (
                <div key={transaction.id} className="p-4 hover-elevate flex items-center justify-between" data-testid={`transaction-${i}`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      transaction.type === 'credit' ? 'bg-green-500/20' :
                      transaction.type === 'debit' ? 'bg-red-500/20' :
                      'bg-yellow-500/20'
                    }`}>
                      {transaction.type === 'credit' ? (
                        <ArrowDownLeft className="h-5 w-5 text-green-400" />
                      ) : transaction.type === 'debit' ? (
                        <ArrowUpRight className="h-5 w-5 text-red-400" />
                      ) : (
                        <ArrowUpRight className="h-5 w-5 text-yellow-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-mono font-bold ${
                      transaction.type === 'credit' ? 'text-green-400' :
                      transaction.type === 'debit' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}${transaction.amount}
                    </p>
                    <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="deposit" className="m-0 p-6">
            <div className="max-w-md mx-auto space-y-6">
              <div className="space-y-2">
                <Label htmlFor="deposit-amount">Amount</Label>
                <Input
                  id="deposit-amount"
                  type="number"
                  placeholder="0.00"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="backdrop-blur-lg bg-white/5"
                  data-testid="input-deposit-amount"
                />
              </div>

              <div className="space-y-3">
                <Label>Payment Method</Label>
                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="flex-col h-auto py-4 backdrop-blur-lg bg-white/5" data-testid="button-method-card">
                    <CreditCard className="h-6 w-6 mb-2" />
                    <span className="text-xs">Card</span>
                  </Button>
                  <Button variant="outline" className="flex-col h-auto py-4 backdrop-blur-lg bg-white/5" data-testid="button-method-bank">
                    <Building2 className="h-6 w-6 mb-2" />
                    <span className="text-xs">Bank</span>
                  </Button>
                  <Button variant="outline" className="flex-col h-auto py-4 backdrop-blur-lg bg-white/5" data-testid="button-method-upi">
                    <Smartphone className="h-6 w-6 mb-2" />
                    <span className="text-xs">UPI</span>
                  </Button>
                </div>
              </div>

              <Button className="w-full bg-player-gradient" data-testid="button-confirm-deposit">
                Confirm Deposit
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="withdraw" className="m-0 p-6">
            <div className="max-w-md mx-auto space-y-6">
              <div className="space-y-2">
                <Label htmlFor="withdraw-amount">Amount</Label>
                <Input
                  id="withdraw-amount"
                  type="number"
                  placeholder="0.00"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="backdrop-blur-lg bg-white/5"
                  data-testid="input-withdraw-amount"
                />
                <p className="text-xs text-muted-foreground">Available: $450.00</p>
              </div>

              <div className="space-y-3">
                <Label>Withdrawal Method</Label>
                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="flex-col h-auto py-4 backdrop-blur-lg bg-white/5" data-testid="button-withdraw-bank">
                    <Building2 className="h-6 w-6 mb-2" />
                    <span className="text-xs">Bank</span>
                  </Button>
                  <Button variant="outline" className="flex-col h-auto py-4 backdrop-blur-lg bg-white/5" data-testid="button-withdraw-upi">
                    <Smartphone className="h-6 w-6 mb-2" />
                    <span className="text-xs">UPI</span>
                  </Button>
                  <Button variant="outline" className="flex-col h-auto py-4 backdrop-blur-lg bg-white/5" data-testid="button-withdraw-paypal">
                    <DollarSign className="h-6 w-6 mb-2" />
                    <span className="text-xs">PayPal</span>
                  </Button>
                </div>
              </div>

              <Button className="w-full bg-player-gradient" data-testid="button-confirm-withdraw">
                Confirm Withdrawal
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
