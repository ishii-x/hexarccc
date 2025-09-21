import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Heart, 
  Thermometer, 
  Activity, 
  Droplets, 
  Brain, 
  AlertCircle,
  TrendingUp,
  TrendingDown,
  User
} from "lucide-react";

interface CrewMember {
  id: string;
  name: string;
  role: string;
  heartRate: number;
  temperature: number;
  oxygenSat: number;
  bloodPressure: { systolic: number; diastolic: number };
  stressLevel: number;
  alertLevel: 'normal' | 'caution' | 'warning' | 'critical';
}

const mockCrew: CrewMember[] = [
  {
    id: "CDR-001",
    name: "Sarah Chen",
    role: "Commander",
    heartRate: 72,
    temperature: 98.6,
    oxygenSat: 99,
    bloodPressure: { systolic: 120, diastolic: 80 },
    stressLevel: 15,
    alertLevel: 'normal'
  },
  {
    id: "PLT-002", 
    name: "Marcus Rodriguez",
    role: "Pilot",
    heartRate: 68,
    temperature: 98.4,
    oxygenSat: 98,
    bloodPressure: { systolic: 118, diastolic: 78 },
    stressLevel: 22,
    alertLevel: 'caution'
  },
  {
    id: "SPC-003",
    name: "Elena Volkov",
    role: "Mission Specialist", 
    heartRate: 85,
    temperature: 99.1,
    oxygenSat: 97,
    bloodPressure: { systolic: 135, diastolic: 88 },
    stressLevel: 45,
    alertLevel: 'warning'
  },
  {
    id: "SPC-004",
    name: "James Park",
    role: "Flight Engineer",
    heartRate: 78,
    temperature: 98.8,
    oxygenSat: 99,
    bloodPressure: { systolic: 122, diastolic: 82 },
    stressLevel: 18,
    alertLevel: 'normal'
  }
];

const alertConfig = {
  normal: { color: "success", bgColor: "bg-success/10", borderColor: "border-success/30" },
  caution: { color: "warning", bgColor: "bg-warning/10", borderColor: "border-warning/30" },
  warning: { color: "destructive", bgColor: "bg-destructive/10", borderColor: "border-destructive/30" },
  critical: { color: "destructive", bgColor: "bg-destructive/20", borderColor: "border-destructive/50" }
};

export default function HealthMonitor() {
  const [crewData, setCrewData] = useState<CrewMember[]>(mockCrew);

  useEffect(() => {
    const interval = setInterval(() => {
      setCrewData(prev => prev.map(member => ({
        ...member,
        heartRate: Math.max(60, Math.min(100, member.heartRate + (Math.random() - 0.5) * 6)),
        temperature: Math.max(97, Math.min(101, member.temperature + (Math.random() - 0.5) * 0.4)),
        oxygenSat: Math.max(95, Math.min(100, member.oxygenSat + (Math.random() - 0.5) * 2)),
        stressLevel: Math.max(0, Math.min(100, member.stressLevel + (Math.random() - 0.5) * 10))
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getVitalStatus = (vital: string, value: number) => {
    const ranges = {
      heartRate: { normal: [60, 90], caution: [50, 100], critical: [40, 120] },
      temperature: { normal: [98.0, 99.5], caution: [97.5, 100.5], critical: [96.0, 102.0] },
      oxygenSat: { normal: [97, 100], caution: [95, 96], critical: [90, 94] },
      stressLevel: { normal: [0, 30], caution: [30, 60], critical: [60, 100] }
    };

    const range = ranges[vital as keyof typeof ranges];
    if (!range) return 'normal';

    if (value >= range.normal[0] && value <= range.normal[1]) return 'normal';
    if (value >= range.caution[0] && value <= range.caution[1]) return 'caution';
    return 'critical';
  };

  const renderVitalCard = (member: CrewMember) => {
    const config = alertConfig[member.alertLevel];

    return (
      <motion.div
        key={member.id}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className={`p-4 ${config.bgColor} ${config.borderColor} border backdrop-blur-sm hover:shadow-glow-accent transition-all duration-300`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${config.bgColor} ${config.borderColor} border-2 flex items-center justify-center`}>
                <User className={`w-5 h-5 text-${config.color}`} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            </div>
            <Badge 
              variant="outline"
              className={`${config.borderColor} text-${config.color} bg-${config.color}/5`}
            >
              {member.alertLevel.toUpperCase()}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-destructive animate-pulse" />
                  <span className="text-sm">Heart Rate</span>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-foreground">
                    {member.heartRate.toFixed(0)} BPM
                  </div>
                  <div className={`text-xs text-${getVitalStatus('heartRate', member.heartRate) === 'normal' ? 'success' : getVitalStatus('heartRate', member.heartRate) === 'caution' ? 'warning' : 'destructive'}`}>
                    {getVitalStatus('heartRate', member.heartRate) === 'normal' ? 'Normal' : 
                     getVitalStatus('heartRate', member.heartRate) === 'caution' ? 'Caution' : 'Critical'}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-warning" />
                  <span className="text-sm">Temperature</span>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-foreground">
                    {member.temperature.toFixed(1)}°F
                  </div>
                  <div className={`text-xs text-${getVitalStatus('temperature', member.temperature) === 'normal' ? 'success' : getVitalStatus('temperature', member.temperature) === 'caution' ? 'warning' : 'destructive'}`}>
                    {getVitalStatus('temperature', member.temperature) === 'normal' ? 'Normal' : 
                     getVitalStatus('temperature', member.temperature) === 'caution' ? 'Elevated' : 'Fever'}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-accent" />
                  <span className="text-sm">O₂ Sat</span>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-foreground">
                    {member.oxygenSat.toFixed(0)}%
                  </div>
                  <div className={`text-xs text-${getVitalStatus('oxygenSat', member.oxygenSat) === 'normal' ? 'success' : getVitalStatus('oxygenSat', member.oxygenSat) === 'caution' ? 'warning' : 'destructive'}`}>
                    {getVitalStatus('oxygenSat', member.oxygenSat) === 'normal' ? 'Optimal' : 
                     getVitalStatus('oxygenSat', member.oxygenSat) === 'caution' ? 'Low' : 'Critical'}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-primary" />
                  <span className="text-sm">Stress</span>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-foreground">
                    {member.stressLevel.toFixed(0)}%
                  </div>
                  <div className={`text-xs text-${getVitalStatus('stressLevel', member.stressLevel) === 'normal' ? 'success' : getVitalStatus('stressLevel', member.stressLevel) === 'caution' ? 'warning' : 'destructive'}`}>
                    {getVitalStatus('stressLevel', member.stressLevel) === 'normal' ? 'Low' : 
                     getVitalStatus('stressLevel', member.stressLevel) === 'caution' ? 'Moderate' : 'High'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-border/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Blood Pressure</span>
              <span className="font-mono text-foreground">
                {member.bloodPressure.systolic}/{member.bloodPressure.diastolic} mmHg
              </span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button size="sm" variant="outline" className="flex-1">
              <Activity className="w-3 h-3 mr-1" />
              Detailed
            </Button>
            <Button size="sm" variant="ghost">
              <AlertCircle className="w-3 h-3 mr-1" />
              Alert
            </Button>
          </div>
        </Card>
      </motion.div>
    );
  };

  const criticalAlerts = crewData.filter(member => 
    member.alertLevel === 'critical' || member.alertLevel === 'warning'
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Crew Health Monitor</h2>
        <div className="flex gap-2">
          <Button variant="success" size="sm">
            <TrendingUp className="w-4 h-4 mr-2" />
            All Systems Nominal
          </Button>
          {criticalAlerts.length > 0 && (
            <Button variant="critical" size="sm">
              <AlertCircle className="w-4 h-4 mr-2" />
              {criticalAlerts.length} Alert{criticalAlerts.length !== 1 ? 's' : ''}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {crewData.map(member => renderVitalCard(member))}
      </div>

      {criticalAlerts.length > 0 && (
        <Card className="p-4 bg-destructive/10 border-destructive/30 border">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-destructive animate-pulse" />
            <h3 className="font-semibold text-destructive">Critical Health Alerts</h3>
          </div>
          <div className="space-y-2">
            {criticalAlerts.map(member => (
              <div key={member.id} className="flex justify-between items-center text-sm">
                <span className="text-foreground">{member.name} - {member.role}</span>
                <Badge variant="outline" className="text-destructive border-destructive/50">
                  {member.alertLevel}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}