import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Calendar, DollarSign } from "lucide-react";

interface TournamentCardProps {
  id: string;
  title: string;
  game: string;
  image: string;
  prizePool: string;
  participants: number;
  maxParticipants: number;
  startDate: string;
  entryFee: string;
  status: 'open' | 'full' | 'live' | 'completed';
  onJoin?: () => void;
}

export default function TournamentCard({
  title,
  game,
  image,
  prizePool,
  participants,
  maxParticipants,
  startDate,
  entryFee,
  status,
  onJoin
}: TournamentCardProps) {
  const statusColors = {
    open: 'bg-green-500/20 text-green-400 border-green-500/30',
    full: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    live: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    completed: 'bg-muted text-muted-foreground'
  };

  return (
    <Card className="overflow-hidden backdrop-blur-xl bg-white/5 border-white/10 hover-elevate group" data-testid="card-tournament">
      <div className="relative h-40 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <Badge className={`absolute top-3 right-3 ${statusColors[status]}`} data-testid="badge-status">
          {status.toUpperCase()}
        </Badge>
        <Badge variant="secondary" className="absolute bottom-3 left-3 backdrop-blur-lg bg-black/50" data-testid="badge-prize">
          <Trophy className="h-3 w-3 mr-1 text-yellow-400" />
          {prizePool}
        </Badge>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">{game}</p>
          <h3 className="text-lg font-bold line-clamp-1" data-testid="text-tournament-title">{title}</h3>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{participants}/{maxParticipants}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{startDate}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground col-span-2">
            <DollarSign className="h-4 w-4" />
            <span>Entry: {entryFee}</span>
          </div>
        </div>

        {status === 'open' && (
          <Button 
            className="w-full bg-player-gradient" 
            onClick={onJoin}
            data-testid="button-join-tournament"
          >
            Join Tournament
          </Button>
        )}
        {status === 'live' && (
          <Button variant="outline" className="w-full" data-testid="button-view-bracket">
            View Bracket
          </Button>
        )}
      </div>
    </Card>
  );
}
