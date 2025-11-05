import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Home, 
  Search, 
  Trophy, 
  TrendingUp, 
  User, 
  Wallet,
  LogOut,
  Gamepad2,
  DollarSign,
  Award,
  Activity,
  Users,
  Calendar
} from "lucide-react";
import TournamentCard from "@/components/TournamentCard";
import fpsImage from '@assets/generated_images/FPS_tournament_banner_f1a77c00.png';
import battleRoyaleImage from '@assets/generated_images/Battle_Royale_banner_649c3050.png';
import mobaImage from '@assets/generated_images/MOBA_tournament_banner_db8582f7.png';

export default function PlayerDashboard() {
  const [activePage, setActivePage] = useState("home");

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "browse", label: "Browse", icon: Search },
    { id: "tournaments", label: "My Tournaments", icon: Trophy },
    { id: "leaderboard", label: "Leaderboard", icon: TrendingUp },
    { id: "profile", label: "Profile", icon: User },
    { id: "wallet", label: "Wallet", icon: Wallet },
  ];

  const stats = [
    { label: "Tournaments", value: "12", icon: Trophy, color: "text-blue-400" },
    { label: "Wins", value: "7", icon: Award, color: "text-green-400" },
    { label: "Earnings", value: "$450", icon: DollarSign, color: "text-yellow-400" },
    { label: "Rank", value: "#247", icon: TrendingUp, color: "text-purple-400" },
  ];

  const upcomingTournaments = [
    {
      id: "1",
      title: "Pro League Finals",
      game: "CS2",
      image: fpsImage,
      prizePool: "$5,000",
      participants: 24,
      maxParticipants: 32,
      startDate: "Dec 15",
      entryFee: "$25",
      status: "open" as const
    },
    {
      id: "2",
      title: "Battle Royale Cup",
      game: "Fortnite",
      image: battleRoyaleImage,
      prizePool: "$3,000",
      participants: 45,
      maxParticipants: 50,
      startDate: "Dec 18",
      entryFee: "$15",
      status: "open" as const
    },
  ];

  const recentMatches = [
    { game: "CS2", result: "Win", score: "16-14", date: "2 hours ago" },
    { game: "Valorant", result: "Loss", score: "11-13", date: "1 day ago" },
    { game: "League", result: "Win", score: "Victory", date: "2 days ago" },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <aside className="w-64 border-r border-white/10 backdrop-blur-xl bg-white/5 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8 px-2">
          <Gamepad2 className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold bg-player-gradient bg-clip-text text-transparent">eSports Arena</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all hover-elevate ${
                activePage === item.id
                  ? 'bg-primary text-primary-foreground'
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
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">Player</p>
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
            <h1 className="text-4xl font-bold mb-2">Welcome back, John! 👋</h1>
            <p className="text-muted-foreground">Ready to dominate the competition?</p>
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
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Upcoming Tournaments</h2>
              <Button variant="outline" data-testid="button-view-all">View All</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingTournaments.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  {...tournament}
                  onJoin={() => console.log('Joined tournament:', tournament.id)}
                />
              ))}
              <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10 border-dashed flex items-center justify-center hover-elevate cursor-pointer" data-testid="card-browse-more">
                <div className="text-center">
                  <Search className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Browse more tournaments</p>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10">
              <h3 className="text-xl font-bold mb-4">Recent Match History</h3>
              <div className="space-y-3">
                {recentMatches.map((match, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover-elevate" data-testid={`match-${i}`}>
                    <div className="flex items-center gap-3">
                      <Gamepad2 className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{match.game}</p>
                        <p className="text-sm text-muted-foreground">{match.score}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={match.result === 'Win' ? 'default' : 'secondary'}>
                        {match.result}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{match.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10">
              <h3 className="text-xl font-bold mb-4">Activity Feed</h3>
              <div className="space-y-3">
                {[
                  { icon: Trophy, text: "You won the 'Weekend Warriors' tournament!", time: "3 hours ago" },
                  { icon: Users, text: "New player joined your team", time: "5 hours ago" },
                  { icon: Calendar, text: "Tournament starts in 24 hours", time: "1 day ago" },
                  { icon: Activity, text: "You reached Rank #247!", time: "2 days ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover-elevate" data-testid={`activity-${i}`}>
                    <div className="p-2 rounded-lg bg-primary/20">
                      <activity.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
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
