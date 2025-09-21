import { useState, useEffect } from "react"; // ⬅️ added useEffect here
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Rocket,
  Activity,
  Satellite,
  Brain,
  AlertTriangle,
  Users,
  Monitor,
  Zap,
  Globe,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MissionOverview from "@/components/MissionOverview";
import HealthMonitor from "@/components/HealthMonitor";
import SpaceVisualization from "@/components/SpaceVisualization";
import AIAssistant from "@/components/AIAssistant";
import AlertsPanel from "@/components/AlertsPanel";

const Index = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  // ✅ live-updating time
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/signin", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-space text-foreground overflow-hidden">
      {/* ================= Header ================= */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-primary/20 bg-card/10 backdrop-blur-md shadow-glow"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo + Title */}
            <div className="flex items-center gap-4">
              <a href="public/logo.png" target="_blank" rel="noopener noreferrer">
                <img
                  src="/logo.png"
                  alt="Logo"
                  className="w-25 h-12 transition-transform hover:scale-110 
                            hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                />
              </a>
              <div>
                <h1 className="text-1.5xl font-bold bg-white bg-clip-text text-transparent">
                  Indian Intelligence in Space Organization
                </h1>
                <p className="text-xs text-muted-foreground">
                  Mission Control • Real-time Operations Center
                </p>
              </div>
            </div>

            {/* Right Side: Time + Emergency + Avatar */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                {/* ✅ now live updates */}
                <p className="text-sm font-mono text-accent">
                  {time.toLocaleString()} UTC
                </p>
                <p className="text-xs text-muted-foreground">
                  Stardate: {(Date.now() / 100000).toFixed(2)}
                </p>
              </div>

              <Button variant="critical" size="sm">
                <AlertTriangle className="w-4 h-4 mr-2" />
                EMERGENCY
              </Button>

              {/* ✅ Avatar with ONLY Sign Out */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden cursor-pointer hover:scale-110 transition-transform shadow-md">
                    <img
                      src="/image.png"
                      alt="Account"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40 bg-card border border-primary/20 shadow-md">
                  <DropdownMenuItem onClick={handleSignOut}>
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ================= Main Tabs ================= */}
      <main className="container mx-auto px-6 py-8">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-8"
        >
          <TabsList className="grid w-full grid-cols-6 bg-card/20 backdrop-blur-sm border border-primary/20">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="health" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Health
            </TabsTrigger>
            <TabsTrigger value="3d" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              3D View
            </TabsTrigger>
            <TabsTrigger value="prediction" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Prediction
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              AI Assistant
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Alerts
            </TabsTrigger>
          </TabsList>

          {/* Animated tab switch */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TabsContent value="overview" className="space-y-6">
              <MissionOverview />
            </TabsContent>

            <TabsContent value="health" className="space-y-6">
              <HealthMonitor />
            </TabsContent>

            <TabsContent value="3d" className="space-y-6">
              <SpaceVisualization />
            </TabsContent>

            <TabsContent value="prediction" className="space-y-6">
              <p className="text-muted-foreground">
                Prediction module coming soon...
              </p>
            </TabsContent>

            <TabsContent value="ai" className="space-y-6">
              <AIAssistant />
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <AlertsPanel />
            </TabsContent>
          </motion.div>
        </Tabs>

        {/* ================= Footer Stats ================= */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 pt-8 border-t border-primary/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-gradient-card border-success/30 text-center hover:shadow-glow-success transition-all">
              <Users className="w-6 h-6 text-success mx-auto mb-2" />
              <div className="font-bold text-success">23</div>
              <div className="text-xs text-muted-foreground">Active Crew</div>
            </Card>

            <Card className="p-4 bg-gradient-card border-primary/30 text-center hover:shadow-glow transition-all">
              <Satellite className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="font-bold text-primary">7</div>
              <div className="text-xs text-muted-foreground">Active Missions</div>
            </Card>

            <Card className="p-4 bg-gradient-card border-accent/30 text-center hover:shadow-glow-accent transition-all">
              <Zap className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="font-bold text-accent">98.7%</div>
              <div className="text-xs text-muted-foreground">System Health</div>
            </Card>

            <Card className="p-4 bg-gradient-card border-warning/30 text-center hover:shadow-glow-warning transition-all">
              <AlertTriangle className="w-6 h-6 text-warning mx-auto mb-2" />
              <div className="font-bold text-warning">2</div>
              <div className="text-xs text-muted-foreground">Active Alerts</div>
            </Card>
          </div>
        </motion.footer>
      </main>

      {/* ================= Floating Glow Effects ================= */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-success/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </div>
  );
};

export default Index;
