import { useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { motion } from "framer-motion";

const UserDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    navigate("/");
  };

  return (
    <div className="min-h-screen p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-6xl mx-auto space-y-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold font-display text-gradient-primary">
              User Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Discover nearby services and manage your sessions
            </p>
          </div>
          <GlassButton variant="outline" onClick={handleLogout}>
            Logout
          </GlassButton>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Welcome Card */}
          <GlassCard variant="glow" className="col-span-1">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Welcome</h2>
              <p className="text-muted-foreground">
                Start discovering services near you or view your account settings.
              </p>
              <GlassButton variant="primary" className="w-full">
                Explore Services
              </GlassButton>
            </div>
          </GlassCard>

          {/* Map Card */}
          <GlassCard variant="default" className="col-span-1 md:col-span-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Nearby Services</h2>
              <div className="h-48 rounded-lg bg-card/50 flex items-center justify-center border border-primary/20">
                <p className="text-muted-foreground">Map will appear here</p>
              </div>
            </div>
          </GlassCard>

          {/* Active Session Card */}
          <GlassCard variant="default" className="col-span-1">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Active Session</h2>
              <p className="text-muted-foreground">
                No active session. Start one by selecting a service.
              </p>
            </div>
          </GlassCard>

          {/* Wallet Card */}
          <GlassCard variant="default" className="col-span-1">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Wallet</h2>
              <p className="text-4xl font-bold text-primary">₹1,500.00</p>
              <GlassButton variant="secondary" className="w-full">
                Top Up
              </GlassButton>
            </div>
          </GlassCard>

          {/* Stats Card */}
          <GlassCard variant="default" className="col-span-1">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Stats</h2>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Sessions: 12</p>
                <p className="text-sm text-muted-foreground">Time Saved: 2.5 kg CO₂e</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </motion.div>
    </div>
  );
};

export default UserDashboard;
