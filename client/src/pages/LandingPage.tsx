import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight, Zap, BarChart3, Trophy, Shield, Users, Star, Activity, Award, Target, Gamepad2, Globe } from "lucide-react";
import { SiDiscord, SiGoogle } from "react-icons/si";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <div className="relative z-10">
        <header className="border-b border-white/10 backdrop-blur-xl bg-background/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-player-gradient bg-clip-text text-transparent">eSports Arena</span>
            </div>
            <Link href="/auth">
              <Button variant="outline" className="backdrop-blur-lg" data-testid="button-signin">
                Sign In
              </Button>
            </Link>
          </div>
        </header>

        <section className="min-h-[90vh] flex items-center justify-center px-4 py-16">
          <div className="max-w-7xl w-full">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                The Ultimate <span className="bg-player-gradient bg-clip-text text-transparent">eSports</span> Platform
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Compete in tournaments, organize events, and climb the leaderboards
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <Card className="p-8 backdrop-blur-xl bg-white/5 border-white/10 hover-elevate relative overflow-hidden group" data-testid="card-player">
                <div className="absolute inset-0 bg-player-gradient opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="relative z-10">
                  <div className="inline-block p-3 rounded-lg bg-player-gradient/20 border border-blue-500/30 mb-4">
                    <Trophy className="h-8 w-8 text-blue-400" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Join as Player</h2>
                  <p className="text-muted-foreground mb-6">
                    Register, join tournaments, track leaderboards, and win rewards
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <Zap className="h-5 w-5 text-blue-400" />
                      <span>Instant match-ready</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <BarChart3 className="h-5 w-5 text-blue-400" />
                      <span>Track your progress</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Trophy className="h-5 w-5 text-blue-400" />
                      <span>Win amazing rewards</span>
                    </div>
                  </div>

                  <Badge variant="secondary" className="mb-6 backdrop-blur-lg bg-white/5">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        <Avatar className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs">JD</AvatarFallback>
                        </Avatar>
                        <Avatar className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs">SK</AvatarFallback>
                        </Avatar>
                        <Avatar className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs">ML</AvatarFallback>
                        </Avatar>
                      </div>
                      <span>Join 50k+ players</span>
                    </div>
                  </Badge>

                  <Link href="/auth?role=player">
                    <Button className="w-full bg-player-gradient hover:opacity-90 mb-4 group" data-testid="button-player-signin">
                      Sign In Now
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 backdrop-blur-lg bg-white/5" data-testid="button-google-player">
                      <SiGoogle className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 backdrop-blur-lg bg-white/5" data-testid="button-phone-player">
                      <Globe className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 backdrop-blur-lg bg-white/5" data-testid="button-discord-player">
                      <SiDiscord className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-8 backdrop-blur-xl bg-white/5 border-white/10 hover-elevate relative overflow-hidden group" data-testid="card-organizer">
                <div className="absolute inset-0 bg-organizer-gradient opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="relative z-10">
                  <div className="inline-block p-3 rounded-lg bg-organizer-gradient/20 border border-orange-500/30 mb-4">
                    <Star className="h-8 w-8 text-orange-400" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Host Tournament</h2>
                  <p className="text-muted-foreground mb-6">
                    Create & manage brackets, entries, prizes and live standings
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <Shield className="h-5 w-5 text-orange-400" />
                      <span>Secure tournament tools</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-orange-400" />
                      <span>Manage brackets easily</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Star className="h-5 w-5 text-orange-400" />
                      <span>Launch in minutes</span>
                    </div>
                  </div>

                  <Badge variant="secondary" className="mb-6 backdrop-blur-lg bg-white/5">
                    5000+ tournaments hosted
                  </Badge>

                  <Link href="/auth?role=organizer">
                    <Button className="w-full bg-organizer-gradient hover:opacity-90 mb-4 group" data-testid="button-organizer-launch">
                      Launch Event
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 backdrop-blur-lg bg-white/5" data-testid="button-google-organizer">
                      <SiGoogle className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 backdrop-blur-lg bg-white/5" data-testid="button-phone-organizer">
                      <Globe className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 backdrop-blur-lg bg-white/5" data-testid="button-discord-organizer">
                      <SiDiscord className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-8">Why eSports Arena?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: Activity, title: "Real-time Brackets", desc: "Live tournament brackets with instant updates" },
                  { icon: Target, title: "Automated Scoring", desc: "Automatic score tracking and validation" },
                  { icon: Trophy, title: "Prize Distribution", desc: "Secure and automated prize payouts" },
                  { icon: BarChart3, title: "Live Leaderboards", desc: "Track rankings in real-time" },
                  { icon: Users, title: "Team Management", desc: "Create and manage teams easily" },
                  { icon: Gamepad2, title: "Multi-game Support", desc: "Support for all major esports titles" },
                ].map((feature, i) => (
                  <Card key={i} className="p-6 backdrop-blur-xl bg-white/5 border-white/10 hover-elevate" data-testid={`card-feature-${i}`}>
                    <div className="inline-block p-2 rounded-lg bg-primary/20 border border-primary/30 mb-3">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
