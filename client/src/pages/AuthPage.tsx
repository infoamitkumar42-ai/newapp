import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Gamepad2, ArrowLeft } from "lucide-react";
import { SiGoogle, SiDiscord } from "react-icons/si";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    let strength = 0;
    if (value.length >= 8) strength += 25;
    if (/[A-Z]/.test(value)) strength += 25;
    if (/[0-9]/.test(value)) strength += 25;
    if (/[^A-Za-z0-9]/.test(value)) strength += 25;
    setPasswordStrength(strength);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Auth submit:', { email, isSignUp });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <div className="relative z-10 w-full max-w-md">
        <Link href="/">
          <Button variant="ghost" className="mb-4" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <Card className="p-8 backdrop-blur-xl bg-white/5 border-white/10">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Gamepad2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-player-gradient bg-clip-text text-transparent">eSports Arena</span>
          </div>

          <div className="flex rounded-lg bg-secondary/50 p-1 mb-6">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 px-4 rounded-md transition-all ${!isSignUp ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
              data-testid="button-signin-tab"
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 py-2 px-4 rounded-md transition-all ${isSignUp ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
              data-testid="button-signup-tab"
            >
              Sign Up
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <Button variant="outline" className="w-full backdrop-blur-lg bg-white/5" data-testid="button-google-auth">
              <SiGoogle className="mr-2 h-4 w-4" />
              Continue with Google
            </Button>
            <Button variant="outline" className="w-full backdrop-blur-lg bg-white/5" data-testid="button-discord-auth">
              <SiDiscord className="mr-2 h-4 w-4" />
              Continue with Discord
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="player@esportsarena.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="backdrop-blur-lg bg-white/5"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                className="backdrop-blur-lg bg-white/5"
                data-testid="input-password"
              />
              {isSignUp && password && (
                <div className="space-y-1">
                  <Progress value={passwordStrength} className="h-1" />
                  <p className="text-xs text-muted-foreground">
                    Password strength: {passwordStrength < 50 ? 'Weak' : passwordStrength < 75 ? 'Medium' : 'Strong'}
                  </p>
                </div>
              )}
            </div>

            {!isSignUp && (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" data-testid="checkbox-remember" />
                  <label htmlFor="remember" className="text-sm cursor-pointer">
                    Remember me
                  </label>
                </div>
                <Button variant="ghost" className="p-0 h-auto text-sm" data-testid="button-forgot-password">
                  Forgot password?
                </Button>
              </div>
            )}

            {isSignUp && (
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" data-testid="checkbox-terms" />
                <label htmlFor="terms" className="text-sm cursor-pointer">
                  I agree to the Terms of Service and Privacy Policy
                </label>
              </div>
            )}

            <Button type="submit" className="w-full bg-player-gradient" data-testid="button-submit-auth">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
