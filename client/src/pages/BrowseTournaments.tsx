import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import TournamentCard from "@/components/TournamentCard";
import fpsImage from '@assets/generated_images/FPS_tournament_banner_f1a77c00.png';
import battleRoyaleImage from '@assets/generated_images/Battle_Royale_banner_649c3050.png';
import mobaImage from '@assets/generated_images/MOBA_tournament_banner_db8582f7.png';
import racingImage from '@assets/generated_images/Racing_game_banner_3fb79e87.png';
import fightingImage from '@assets/generated_images/Fighting_game_banner_ee6bab3f.png';
import sportsImage from '@assets/generated_images/Sports_game_banner_1ca9258d.png';

export default function BrowseTournaments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGame, setSelectedGame] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const tournaments = [
    {
      id: "1",
      title: "Pro League Championship Finals",
      game: "Counter-Strike 2",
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
      participants: 50,
      maxParticipants: 50,
      startDate: "Dec 18",
      entryFee: "$15",
      status: "full" as const
    },
    {
      id: "3",
      title: "MOBA Masters",
      game: "League of Legends",
      image: mobaImage,
      prizePool: "$8,000",
      participants: 16,
      maxParticipants: 16,
      startDate: "Dec 12",
      entryFee: "$50",
      status: "live" as const
    },
    {
      id: "4",
      title: "Speed Demons Racing",
      game: "Forza Motorsport",
      image: racingImage,
      prizePool: "$2,500",
      participants: 18,
      maxParticipants: 24,
      startDate: "Dec 20",
      entryFee: "$20",
      status: "open" as const
    },
    {
      id: "5",
      title: "Fight Night Championship",
      game: "Street Fighter 6",
      image: fightingImage,
      prizePool: "$4,000",
      participants: 32,
      maxParticipants: 32,
      startDate: "Dec 10",
      entryFee: "$30",
      status: "completed" as const
    },
    {
      id: "6",
      title: "FIFA Champions Cup",
      game: "EA Sports FC 24",
      image: sportsImage,
      prizePool: "$3,500",
      participants: 12,
      maxParticipants: 32,
      startDate: "Dec 22",
      entryFee: "$15",
      status: "open" as const
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Browse Tournaments</h1>
        <p className="text-muted-foreground">Find your next competition</p>
      </div>

      <Card className="p-6 backdrop-blur-xl bg-white/5 border-white/10 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tournaments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 backdrop-blur-lg bg-white/5"
              data-testid="input-search"
            />
          </div>
          <Select value={selectedGame} onValueChange={setSelectedGame}>
            <SelectTrigger className="w-full md:w-48 backdrop-blur-lg bg-white/5" data-testid="select-game">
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
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full md:w-48 backdrop-blur-lg bg-white/5" data-testid="select-status">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="live">Live</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="button-filters">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex gap-2 mt-4 flex-wrap">
          <Badge variant="secondary" className="cursor-pointer hover-elevate" data-testid="badge-filter-free">Free Entry</Badge>
          <Badge variant="secondary" className="cursor-pointer hover-elevate" data-testid="badge-filter-high">High Prize Pool</Badge>
          <Badge variant="secondary" className="cursor-pointer hover-elevate" data-testid="badge-filter-beginner">Beginner Friendly</Badge>
          <Badge variant="secondary" className="cursor-pointer hover-elevate" data-testid="badge-filter-premium">Premium</Badge>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tournaments.map((tournament) => (
          <TournamentCard
            key={tournament.id}
            {...tournament}
            onJoin={() => console.log('Joined tournament:', tournament.id)}
          />
        ))}
      </div>
    </div>
  );
}
