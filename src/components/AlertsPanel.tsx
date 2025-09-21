import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Zap, 
  Activity, 
  Satellite, 
  Heart, 
  Shield,
  X,
  Volume2,
  VolumeX
} from "lucide-react";

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'info' | 'success';
  category: 'health' | 'systems' | 'mission' | 'communication' | 'security';
  timestamp: Date;
  acknowledged: boolean;
  autoResolve?: boolean;
}

const mockAlerts: Alert[] = [
  {
    id: "ALERT-001",
    title: "Elevated Stress Levels - Elena Volkov",
    description: "Mission Specialist showing cortisol levels 45% above baseline. Recommend immediate psychological evaluation.",
    severity: "warning",
    category: "health",
    timestamp: new Date(Date.now() - 120000),
    acknowledged: false
  },
  {
    id: "ALERT-002", 
    title: "Fuel Level Critical - Mars Mission",
    description: "Propellant reserves at 45%. Trajectory optimization required to maintain mission parameters.",
    severity: "critical",
    category: "mission",
    timestamp: new Date(Date.now() - 300000),
    acknowledged: false
  },
  {
    id: "ALERT-003",
    title: "Communication Blackout Approaching",
    description: "Solar interference will cause 4-hour communication loss starting in 2 hours 15 minutes.",
    severity: "info",
    category: "communication",
    timestamp: new Date(Date.now() - 60000),
    acknowledged: true
  },
  {
    id: "ALERT-004",
    title: "ISS System Nominal",
    description: "All critical systems operating within normal parameters. Life support at 98% efficiency.",
    severity: "success",
    category: "systems",
    timestamp: new Date(Date.now() - 180000),
    acknowledged: true
  }
];

const severityConfig = {
  critical: {
    color: "destructive",
    icon: AlertTriangle,
    bgColor: "bg-destructive/20",
    borderColor: "border-destructive/50",
    textColor: "text-destructive"
  },
  warning: {
    color: "warning", 
    icon: AlertTriangle,
    bgColor: "bg-warning/20",
    borderColor: "border-warning/50",
    textColor: "text-warning"
  },
  info: {
    color: "accent",
    icon: Clock,
    bgColor: "bg-accent/20", 
    borderColor: "border-accent/50",
    textColor: "text-accent"
  },
  success: {
    color: "success",
    icon: CheckCircle,
    bgColor: "bg-success/20",
    borderColor: "border-success/50", 
    textColor: "text-success"
  }
};

const categoryIcons = {
  health: Heart,
  systems: Zap,
  mission: Satellite,
  communication: Activity,
  security: Shield
};

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unacknowledged' | 'critical'>('all');

  useEffect(() => {
    // Simulate new alerts
    const interval = setInterval(() => {
      if (Math.random() < 0.15) { // 15% chance
        const severities: Alert['severity'][] = ['info', 'warning', 'critical'];
        const categories: Alert['category'][] = ['health', 'systems', 'mission', 'communication', 'security'];
        
        const newAlert: Alert = {
          id: `ALERT-${Date.now()}`,
          title: generateAlertTitle(),
          description: generateAlertDescription(),
          severity: severities[Math.floor(Math.random() * severities.length)],
          category: categories[Math.floor(Math.random() * categories.length)],
          timestamp: new Date(),
          acknowledged: false
        };
        
        setAlerts(prev => [newAlert, ...prev.slice(0, 19)]); // Keep last 20 alerts
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const generateAlertTitle = () => {
    const titles = [
      "Solar Array Efficiency Decrease",
      "Oxygen Recycler Performance Drop", 
      "Crew Member Heart Rate Spike",
      "Navigation System Drift Detected",
      "Thermal Control System Warning",
      "Debris Collision Risk Assessment",
      "Backup Power System Test",
      "EVA Suit Pressure Check Required"
    ];
    return titles[Math.floor(Math.random() * titles.length)];
  };

  const generateAlertDescription = () => {
    const descriptions = [
      "Automated systems have detected parameters outside normal operational range.",
      "Immediate attention required to maintain mission safety protocols.",
      "Scheduled maintenance window approaching. Prepare for system checks.",
      "Real-time monitoring has flagged potential anomaly requiring review.",
      "Predictive analysis suggests intervention may be necessary."
    ];
    return descriptions[Math.floor(Math.random() * descriptions.length)];
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'unacknowledged') return !alert.acknowledged;
    if (filter === 'critical') return alert.severity === 'critical';
    return true;
  });

  const criticalCount = alerts.filter(a => a.severity === 'critical' && !a.acknowledged).length;
  const warningCount = alerts.filter(a => a.severity === 'warning' && !a.acknowledged).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mission Alerts</h2>
          <div className="flex items-center gap-4 mt-1">
            <div className="flex items-center gap-2">
              {criticalCount > 0 && (
                <Badge variant="outline" className="text-destructive border-destructive/50 bg-destructive/10 animate-pulse">
                  {criticalCount} Critical
                </Badge>
              )}
              {warningCount > 0 && (
                <Badge variant="outline" className="text-warning border-warning/50 bg-warning/10">
                  {warningCount} Warning
                </Badge>
              )}
              {criticalCount === 0 && warningCount === 0 && (
                <Badge variant="outline" className="text-success border-success/50 bg-success/10">
                  All Clear
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm" 
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
          <div className="flex rounded-lg border border-border bg-card/50">
            {['all', 'unacknowledged', 'critical'].map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "ghost"}
                size="sm"
                onClick={() => setFilter(f as any)}
                className="rounded-none first:rounded-l-lg last:rounded-r-lg"
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {filteredAlerts.map((alert, index) => {
            const config = severityConfig[alert.severity];
            const CategoryIcon = categoryIcons[alert.category];
            const SeverityIcon = config.icon;

            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <Card className={`p-4 ${config.bgColor} ${config.borderColor} border transition-all duration-300 hover:shadow-glow-accent ${
                  alert.severity === 'critical' && !alert.acknowledged ? 'animate-pulse-glow' : ''
                }`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full ${config.bgColor} ${config.borderColor} border-2 flex items-center justify-center flex-shrink-0`}>
                      <SeverityIcon className={`w-5 h-5 ${config.textColor}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground mb-1 leading-tight">
                            {alert.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {alert.description}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissAlert(alert.id)}
                          className="flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <CategoryIcon className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground capitalize">
                              {alert.category}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {alert.timestamp.toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {alert.acknowledged ? (
                            <Badge variant="outline" className="text-success border-success/50 bg-success/10">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Acknowledged
                            </Badge>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => acknowledgeAlert(alert.id)}
                            >
                              Acknowledge
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredAlerts.length === 0 && (
          <Card className="p-8 text-center bg-success/5 border-success/20">
            <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-success mb-2">All Clear</h3>
            <p className="text-muted-foreground">
              No {filter !== 'all' ? filter : ''} alerts at this time. All systems nominal.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}