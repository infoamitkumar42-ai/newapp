import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface Match {
  id: string;
  player1: string;
  player2: string;
  score1?: number;
  score2?: number;
  winner?: string;
  status: 'pending' | 'live' | 'completed';
}

export default function TournamentBracket() {
  const [zoom, setZoom] = useState(100);

  const round1: Match[] = [
    { id: "1", player1: "Player A", player2: "Player B", score1: 16, score2: 12, winner: "Player A", status: "completed" },
    { id: "2", player1: "Player C", player2: "Player D", score1: 13, score2: 16, winner: "Player D", status: "completed" },
    { id: "3", player1: "Player E", player2: "Player F", score1: 14, score2: 16, winner: "Player F", status: "completed" },
    { id: "4", player1: "Player G", player2: "Player H", score1: 16, score2: 11, winner: "Player G", status: "completed" },
  ];

  const round2: Match[] = [
    { id: "5", player1: "Player A", player2: "Player D", score1: 12, score2: 16, winner: "Player D", status: "completed" },
    { id: "6", player1: "Player F", player2: "Player G", status: "live" },
  ];

  const finals: Match[] = [
    { id: "7", player1: "Player D", player2: "TBD", status: "pending" },
  ];

  const MatchCard = ({ match }: { match: Match }) => {
    const getPlayerClass = (player: string) => {
      if (match.winner === player) return "font-bold text-foreground";
      if (match.status === 'completed') return "text-muted-foreground";
      return "text-foreground";
    };

    return (
      <Card className="w-48 p-3 backdrop-blur-xl bg-white/5 border-white/10 hover-elevate" data-testid={`match-${match.id}`}>
        <div className="flex items-center justify-between mb-2">
          <Badge 
            variant={match.status === 'live' ? 'default' : match.status === 'completed' ? 'secondary' : 'outline'}
            className="text-xs"
          >
            {match.status === 'live' ? 'LIVE' : match.status === 'completed' ? 'Done' : 'Pending'}
          </Badge>
          {match.status === 'live' && (
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          )}
        </div>
        
        <div className="space-y-2">
          <div className={`flex items-center justify-between ${getPlayerClass(match.player1)}`}>
            <span className="text-sm truncate">{match.player1}</span>
            {match.score1 !== undefined && (
              <span className="text-sm font-mono ml-2">{match.score1}</span>
            )}
          </div>
          <div className={`flex items-center justify-between ${getPlayerClass(match.player2)}`}>
            <span className="text-sm truncate">{match.player2}</span>
            {match.score2 !== undefined && (
              <span className="text-sm font-mono ml-2">{match.score2}</span>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Tournament Bracket</h1>
          <p className="text-muted-foreground">Pro League Championship - Single Elimination</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setZoom(Math.max(50, zoom - 10))}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setZoom(Math.min(150, zoom + 10))}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setZoom(100)}
            data-testid="button-reset-zoom"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="p-8 backdrop-blur-xl bg-white/5 border-white/10 overflow-auto">
        <div style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
          <div className="flex gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4 mb-4">
                <h3 className="text-lg font-bold">Quarter Finals</h3>
              </div>
              {round1.map((match) => (
                <div key={match.id} className="flex items-center gap-4">
                  <MatchCard match={match} />
                  <div className="w-8 h-px bg-white/20" />
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-16 justify-center">
              <div className="flex items-center gap-4 mb-4">
                <h3 className="text-lg font-bold">Semi Finals</h3>
              </div>
              {round2.map((match) => (
                <div key={match.id} className="flex items-center gap-4">
                  <MatchCard match={match} />
                  <div className="w-8 h-px bg-white/20" />
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <h3 className="text-lg font-bold">Finals</h3>
              </div>
              {finals.map((match) => (
                <div key={match.id} className="flex items-center gap-4">
                  <MatchCard match={match} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6 flex gap-4">
        <Card className="flex-1 p-4 backdrop-blur-xl bg-white/5 border-white/10">
          <h3 className="font-bold mb-2">Legend</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500" />
              <span>Live Match</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default" className="text-xs">LIVE</Badge>
              <span>Currently Playing</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">Done</Badge>
              <span>Match Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">Pending</Badge>
              <span>Awaiting Players</span>
            </div>
          </div>
        </Card>

        <Card className="flex-1 p-4 backdrop-blur-xl bg-white/5 border-white/10">
          <h3 className="font-bold mb-2">Tournament Info</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Format:</span>
              <span>Single Elimination</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Participants:</span>
              <span>8 Players</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Prize Pool:</span>
              <span className="text-yellow-400">$5,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <Badge variant="default">In Progress</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
