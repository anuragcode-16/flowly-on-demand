import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

const SignIn = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "user";
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // TODO: Replace with actual API call to /auth/login
      // For now, simulate a successful login
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Store auth token and role
      localStorage.setItem("authToken", "mock-token-" + Date.now());
      localStorage.setItem("userRole", role);
      
      // Navigate to dashboard
      if (role === "merchant") {
        navigate("/merchant/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      setError("Invalid email or password");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <GlassCard variant="glow">
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold font-display text-gradient-primary">
                Sign In
              </h1>
              <p className="text-muted-foreground">
                {role === "merchant" ? "Merchant Portal" : "User Portal"}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-lg bg-destructive/20 border border-destructive/50 text-destructive text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSignIn} className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-card/50 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-card/50 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Sign In Button */}
              <GlassButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </GlassButton>
            </form>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-primary/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card/50 text-muted-foreground">or</span>
              </div>
            </div>

            {/* Toggle Role */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground text-center">
                {role === "merchant"
                  ? "Are you a user?"
                  : "Are you a merchant?"}
              </p>
              <GlassButton
                variant="outline"
                size="md"
                onClick={() => {
                  const newRole = role === "merchant" ? "user" : "merchant";
                  navigate(`/signin?role=${newRole}`);
                }}
                className="w-full"
              >
                Sign In as {role === "merchant" ? "User" : "Merchant"}
              </GlassButton>
            </div>

            {/* Sign Up Link */}
            <p className="text-sm text-muted-foreground text-center">
              Don't have an account?{" "}
              <button
                onClick={() => navigate(`/signup?role=${role}`)}
                className="text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                Sign Up
              </button>
            </p>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default SignIn;
