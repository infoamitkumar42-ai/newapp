import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Home, 
  Plus, 
  Trophy, 
  BarChart3, 
  User, 
  DollarSign,
  LogOut,
  Gamepad2,
  Users,
  Activity,
  TrendingUp
} from "lucide-react";

export default function OrganizerDashboard() {
  const [activePage, setActivePage] = useState("home");

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "create", label: "Create Tournament", icon: Plus },
    { id: "tournaments", label: "My Tournaments", icon: Trophy },
    { id: "payouts", label: "Payouts", icon: DollarSign },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "profile", label: "Profile", icon: User },
  ];

  const stats = [
    { label: "Tournaments Created", value: "8", icon: Trophy, color: "text-orange-400" },
    { label: "Active Now", value: "3", icon: Activity, color: "text-green-400" },
    { label: "Total Participants", value: "267", icon: Users, color: "text-blue-400" },
    { label: "Revenue", value: "$2,340", icon: DollarSign, color: "text-yellow-400" },
  ];

  const recentTournaments = [
    { name: "Winter Championship", status: "Live", participants: 32, revenue: "$800" },
    { name: "Weekend Warriors", status: "Upcoming", participants: 24, revenue: "$600" },
    { name: "Pro League Finals", status: "Completed", participants: 16, revenue: "$400" },
  ];

  const quickActions = [
    { label: "Create Tournament", icon: Plus, color: "bg-organizer-gradient" },
    { label: "View Brackets", icon: Trophy, color: "bg-primary" },
    { label: "Process Payouts", icon: DollarSign, color: "bg-success-gradient" },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-900">
      <aside className="w-64 border-r border-white/10 backdrop-blur-xl bg-white/5 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8 px-2">
          <Gamepad2 className="h-6 w-6 text-orange-500" />
          <span className="text-xl font-bold bg-organizer-gradient bg-clip-text text-transparent">eSports Arena</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover-elevate ${
                activePage === item.id
                  ? 'bg-orange-500 text-white'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid={`nav-${item.id}`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-white/10 pt-4 mt-4">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback>SK</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Sarah King</p>
              <p className="text-xs text-muted-foreground truncate">Organizer</p>
            </div>
          </div>
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start" data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Organizer Dashboard 🎯</h1>
            <p className="text-muted-foreground">Manage your tournaments and track performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <Card key={i} className="p-6 backdrop-blur-xl bg-white/5 border-white/10" data-testid={`card-stat-${i}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-3xl font-bold font-mono mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, i) => (
                <Card 
                  key={i} 
                  className={`p-6 ${action.color} text-white cursor-pointer hover-elevate group`}
                  data-testid={`card-action-${i}`}
                  onClick={() => console.log('Action clicked:', action.label)}
                >
                  <action.icon className="h-8 w-8 mb-3 group-hover:scale-110 transition-transform" />
                  <p className="font-bold">{action.label}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Recent Tournaments</h3>
                <Button variant="outline" size="sm" data-testid="button-view-all">View All</Button>
              </div>
              <div className="space-y-3">
                {recentTournaments.map((tournament, i) => (
                  <div key={i} className="p-4 rounded-lg bg-white/5 hover-elevate" data-testid={`tournament-${i}`}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{tournament.name}</p>
                      <Badge 
                        variant={tournament.status === 'Live' ? 'default' : tournament.status === 'Upcoming' ? 'secondary' : 'outline'}
                      >
                        {tournament.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{tournament.participants}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>{tournament.revenue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10">
              <h3 className="text-xl font-bold mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                {[
                  { label: "Average Participants", value: "33", change: "+12%" },
                  { label: "Tournament Completion Rate", value: "95%", change: "+5%" },
                  { label: "Average Revenue per Event", value: "$293", change: "+18%" },
                  { label: "Player Satisfaction", value: "4.8/5", change: "+0.3" },
                ].map((metric, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5" data-testid={`metric-${i}`}>
                    <div>
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                      <p className="text-xl font-bold font-mono">{metric.value}</p>
                    </div>
                    <div className="flex items-center gap-1 text-green-400">
                      <TrendingUp className="h-4 w-4" />
                      <span className="text-sm font-medium">{metric.change}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
