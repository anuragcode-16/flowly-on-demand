import { useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { motion } from "framer-motion";

const MerchantDashboard = () => {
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20"></div>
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
            <h1 className="text-4xl font-bold font-display text-gradient-secondary">
              Merchant Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage your services and track revenue
            </p>
          </div>
          <GlassButton variant="outline" onClick={handleLogout}>
            Logout
          </GlassButton>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Revenue Today */}
          <GlassCard variant="glow-secondary">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">Revenue Today</p>
              <p className="text-3xl font-bold text-secondary">₹12,450</p>
              <p className="text-xs text-muted-foreground">+15% from yesterday</p>
            </div>
          </GlassCard>

          {/* Active Sessions */}
          <GlassCard variant="default">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">Active Sessions</p>
              <p className="text-3xl font-bold text-primary">24</p>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </div>
          </GlassCard>

          {/* Avg Session Length */}
          <GlassCard variant="default">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">Avg Session</p>
              <p className="text-3xl font-bold text-accent">27 min</p>
              <p className="text-xs text-muted-foreground">Per session</p>
            </div>
          </GlassCard>

          {/* Utilization */}
          <GlassCard variant="default">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">Utilization</p>
              <p className="text-3xl font-bold text-success">46.2%</p>
              <p className="text-xs text-muted-foreground">Asset availability</p>
            </div>
          </GlassCard>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Heatmap */}
          <GlassCard variant="default" className="lg:col-span-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Live Heatmap</h2>
              <div className="h-64 rounded-lg bg-card/50 flex items-center justify-center border border-secondary/20">
                <p className="text-muted-foreground">Heatmap visualization will appear here</p>
              </div>
            </div>
          </GlassCard>

          {/* Quick Actions */}
          <GlassCard variant="default">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Quick Actions</h2>
              <div className="space-y-3">
                <GlassButton variant="secondary" className="w-full">
                  Create Service
                </GlassButton>
                <GlassButton variant="outline" className="w-full">
                  View Payouts
                </GlassButton>
                <GlassButton variant="outline" className="w-full">
                  Device Management
                </GlassButton>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Recent Sessions */}
        <GlassCard variant="default">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Recent Sessions</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-primary/20">
                  <tr>
                    <th className="text-left py-3 text-muted-foreground font-semibold">User ID</th>
                    <th className="text-left py-3 text-muted-foreground font-semibold">Duration</th>
                    <th className="text-left py-3 text-muted-foreground font-semibold">Amount</th>
                    <th className="text-left py-3 text-muted-foreground font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-primary/10">
                    <td className="py-3 text-foreground">u_****1234</td>
                    <td className="py-3 text-foreground">28 min</td>
                    <td className="py-3 text-foreground">₹560</td>
                    <td className="py-3"><span className="px-3 py-1 rounded-full text-xs bg-success/20 text-success">Active</span></td>
                  </tr>
                  <tr className="border-b border-primary/10">
                    <td className="py-3 text-foreground">u_****5678</td>
                    <td className="py-3 text-foreground">15 min</td>
                    <td className="py-3 text-foreground">₹300</td>
                    <td className="py-3"><span className="px-3 py-1 rounded-full text-xs bg-muted/50 text-muted-foreground">Completed</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default MerchantDashboard;
