import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Trophy, Medal, Award } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  player: string;
  wins: number;
  winRate: number;
  earnings: number;
  avatar: string;
}

export default function Leaderboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGame, setSelectedGame] = useState("all");

  const leaderboard: LeaderboardEntry[] = [
    { rank: 1, player: "ProGamer123", wins: 147, winRate: 87.5, earnings: 15240, avatar: "PG" },
    { rank: 2, player: "EliteSniper", wins: 132, winRate: 84.2, earnings: 12890, avatar: "ES" },
    { rank: 3, player: "NinjaWarrior", wins: 128, winRate: 82.1, earnings: 11650, avatar: "NW" },
    { rank: 4, player: "ShadowMaster", wins: 115, winRate: 79.8, earnings: 9870, avatar: "SM" },
    { rank: 5, player: "ThunderBolt", wins: 108, winRate: 78.3, earnings: 8920, avatar: "TB" },
    { rank: 6, player: "IceQueen", wins: 102, winRate: 76.9, earnings: 8340, avatar: "IQ" },
    { rank: 7, player: "FireDragon", wins: 98, winRate: 75.5, earnings: 7890, avatar: "FD" },
    { rank: 8, player: "StormRider", wins: 94, winRate: 74.1, earnings: 7450, avatar: "SR" },
    { rank: 9, player: "PhantomAce", wins: 89, winRate: 72.8, earnings: 6980, avatar: "PA" },
    { rank: 10, player: "VortexKing", wins: 85, winRate: 71.4, earnings: 6540, avatar: "VK" },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />;
    return null;
  };

  const getRankBadgeClass = (rank: number) => {
    if (rank === 1) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30 font-bold";
    if (rank === 2) return "bg-gray-400/20 text-gray-300 border-gray-400/30 font-bold";
    if (rank === 3) return "bg-amber-600/20 text-amber-400 border-amber-600/30 font-bold";
    return "bg-white/5 text-muted-foreground";
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Global Leaderboard 🏆</h1>
        <p className="text-muted-foreground">Top players ranked by performance and earnings</p>
      </div>

      <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search players..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 backdrop-blur-lg bg-white/5"
              data-testid="input-search-player"
            />
          </div>
          <Select value={selectedGame} onValueChange={setSelectedGame}>
            <SelectTrigger className="w-full md:w-64 backdrop-blur-lg bg-white/5" data-testid="select-game-filter">
              <SelectValue placeholder="All Games" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Games</SelectItem>
              <SelectItem value="cs2">Counter-Strike 2</SelectItem>
              <SelectItem value="valorant">Valorant</SelectItem>
              <SelectItem value="lol">League of Legends</SelectItem>
              <SelectItem value="fortnite">Fortnite</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card className="backdrop-blur-xl bg-white/5 border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left p-4 font-bold">Rank</th>
                <th className="text-left p-4 font-bold">Player</th>
                <th className="text-left p-4 font-bold">Wins</th>
                <th className="text-left p-4 font-bold">Win Rate</th>
                <th className="text-left p-4 font-bold">Earnings</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, i) => (
                <tr 
                  key={entry.rank}
                  className="border-b border-white/5 hover-elevate"
                  data-testid={`row-player-${i}`}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Badge className={`w-12 justify-center ${getRankBadgeClass(entry.rank)}`}>
                        #{entry.rank}
                      </Badge>
                      {getRankIcon(entry.rank)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className={`h-10 w-10 ${entry.rank <= 3 ? 'ring-2 ring-primary' : ''}`}>
                        <AvatarFallback className={entry.rank === 1 ? 'bg-player-gradient' : ''}>
                          {entry.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{entry.player}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono font-bold text-primary">{entry.wins}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-player-gradient rounded-full"
                          style={{ width: `${entry.winRate}%` }}
                        />
                      </div>
                      <span className="font-mono text-sm">{entry.winRate}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono font-bold text-yellow-400">
                      ${entry.earnings.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-white/10 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Showing 1-10 of 50,000+ players</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" data-testid="button-prev-page">Previous</Button>
            <Button variant="outline" size="sm" data-testid="button-next-page">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
