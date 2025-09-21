"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle,
  AlertTriangle,
  Activity,
  Clock,
  Users,
  Fuel,
  Heart,
  Cloud,
} from "lucide-react";

interface MissionData {
  _id: string;
  name: string;
  crew: number;
  duration: number;
  health: number;
  fuel: number;
  oxygen: number;
  status: string;
  milestone: string;
}

const statusConfig: Record<
  string,
  { color: string; icon: any; glow: string }
> = {
  Normal: { color: "green", icon: CheckCircle, glow: "shadow-glow-success" },
  Active: { color: "blue", icon: Activity, glow: "shadow-glow" },
  Critical: { color: "red", icon: AlertTriangle, glow: "shadow-glow-destructive" },
  Maintenance: { color: "yellow", icon: Clock, glow: "shadow-glow-warning" },
};

export default function MissionOverview() {
  const [missions, setMissions] = useState<MissionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/missions")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch missions");
        return res.json();
      })
      .then((data) => {
        setMissions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching missions:", err);
        setError("Failed to load mission data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading missions...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  // Aggregated Stats with safe defaults
  const totalCrew = missions.length > 0 ? missions.reduce((sum, m) => sum + (m.crew || 0), 0) : 0;
  const activeMissions = missions.length || 0;
  const avgHealth =
    missions.length > 0
      ? missions.reduce((sum, m) => sum + (m.health || 0), 0) / missions.length
      : 0;
  const activeAlerts = missions.length > 0 ? missions.filter((m) => m.status === "Critical").length : 0;

  return (
    <div className="space-y-10">

      {/* ==================================================================== */}
      {/* THIS IS THE MISSING SECTION FOR THE SUMMARY CARDS                  */}
      {/* ==================================================================== */}
      
      
      {/* Mission Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {missions.map((mission) => {
          const config = statusConfig[mission.status] || statusConfig["Normal"];
          const StatusIcon = config.icon;

          return (
            <Card
              key={mission._id}
              className={`relative overflow-hidden transition-transform hover:scale-105 ${config.glow}`}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{mission.name}</span>
                  <StatusIcon className={`h-5 w-5 text-${config.color}-500`} />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 text-sm">
                  <div className="flex items-center justify-between">
                    <Users className="h-4 w-4 text-muted-foreground mr-2" />
                    Crew: {mission.crew || 0}
                  </div>
                  <div className="flex items-center justify-between">
                    <Clock className="h-4 w-4 text-muted-foreground mr-2" />
                    Duration: {mission.duration || 0} days
                  </div>
                  <div className="flex items-center justify-between">
                    <Heart className="h-4 w-4 text-muted-foreground mr-2" />
                    Health: {(mission.health || 0).toFixed(1)}%
                  </div>
                  <div className="flex items-center justify-between">
                    <Fuel className="h-4 w-4 text-muted-foreground mr-2" />
                    Fuel: {(mission.fuel || 0).toFixed(1)}%
                  </div>
                  <div className="flex items-center justify-between">
                    <Cloud className="h-4 w-4 text-muted-foreground mr-2" />
                    Oxygen: {(mission.oxygen || 0).toFixed(1)}%
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">
                    Milestone: {mission.milestone || "N/A"}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
    </div>
  );
}