import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

const SignUp = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get("role");
  
  const [role, setRole] = useState<"user" | "merchant">(roleParam === "merchant" ? "merchant" : "user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Replace with actual API call to /auth/register or /merchant/register
      // For now, simulate a successful signup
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
      setError("Failed to create account. Please try again.");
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
                Create Account
              </h1>
              <p className="text-muted-foreground">
                Join {role === "merchant" ? "as a Merchant" : "as a User"}
              </p>
            </div>

            {/* Role Selection */}
            <div className="flex gap-3">
              <button
                onClick={() => setRole("user")}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                  role === "user"
                    ? "bg-gradient-primary text-primary-foreground shadow-glow-primary"
                    : "glass hover:bg-white/10"
                }`}
              >
                User
              </button>
              <button
                onClick={() => setRole("merchant")}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                  role === "merchant"
                    ? "bg-gradient-secondary text-secondary-foreground shadow-glow-secondary"
                    : "glass hover:bg-white/10"
                }`}
              >
                Merchant
              </button>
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
            <form onSubmit={handleSignUp} className="space-y-4">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={role === "merchant" ? "Your Business Name" : "Your Name"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-card/50 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                />
              </div>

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
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-card/50 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-foreground">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="bg-card/50 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Sign Up Button */}
              <GlassButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? "Creating Account..." : "Sign Up"}
              </GlassButton>
            </form>

            {/* Sign In Link */}
            <p className="text-sm text-muted-foreground text-center">
              Already have an account?{" "}
              <button
                onClick={() => navigate(`/signin?role=${role}`)}
                className="text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                Sign In
              </button>
            </p>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default SignUp;
