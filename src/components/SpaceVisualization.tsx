import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Sphere, Ring } from "@react-three/drei";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Satellite, 
  Globe, 
  Zap, 
  Navigation, 
  Play, 
  Pause,
  RotateCcw
} from "lucide-react";
import * as THREE from "three";

// Earth Component
function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial 
        color="#4A90E2"
        emissive="#1a4a7a"
        emissiveIntensity={0.1}
      />
      <Ring 
        args={[2.2, 2.4, 64]} 
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
      >
        <meshBasicMaterial color="#00ff88" opacity={0.3} transparent />
      </Ring>
    </mesh>
  );
}

// ISS/Spacecraft Component  
function Spacecraft({ position, color = "#ff6b35", label }: { position: [number, number, number]; color?: string; label: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.position.x = position[0] * Math.cos(time * 0.5);
      meshRef.current.position.z = position[2] * Math.sin(time * 0.5);
      meshRef.current.position.y = position[1] + Math.sin(time) * 0.1;
      
      meshRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <boxGeometry args={[0.3, 0.1, 0.6]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh ref={meshRef}>
        <cylinderGeometry args={[0.05, 0.05, 0.8]} />
        <meshStandardMaterial 
          color="#silver" 
          emissive="#444444"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

// Moon Component
function Moon() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.position.x = 8 * Math.cos(time * 0.2);
      meshRef.current.position.z = 8 * Math.sin(time * 0.2);
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.6, 16, 16]} />
      <meshStandardMaterial 
        color="#C0C0C0"
        emissive="#404040"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

// Debris Field
function DebrisField() {
  const debrisRef = useRef<THREE.InstancedMesh>(null);
  const count = 50;
  
  useFrame((state) => {
    if (debrisRef.current) {
      for (let i = 0; i < count; i++) {
        const time = state.clock.getElapsedTime();
        const matrix = new THREE.Matrix4();
        const radius = 3 + Math.random() * 2;
        const angle = (time * 0.3 + i * 0.1) % (Math.PI * 2);
        
        matrix.setPosition(
          radius * Math.cos(angle),
          (Math.random() - 0.5) * 2,
          radius * Math.sin(angle)
        );
        
        debrisRef.current.setMatrixAt(i, matrix);
      }
      debrisRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={debrisRef} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[0.02]} />
      <meshBasicMaterial color="#ff4444" />
    </instancedMesh>
  );
}

interface MissionTarget {
  id: string;
  name: string;
  type: 'station' | 'mission' | 'debris';
  position: [number, number, number];
  color: string;
  status: string;
}

const missionTargets: MissionTarget[] = [
  {
    id: "ISS",
    name: "International Space Station", 
    type: "station",
    position: [3, 0.5, 0],
    color: "#00ff88",
    status: "Nominal"
  },
  {
    id: "ARTEMIS",
    name: "Artemis Spacecraft",
    type: "mission", 
    position: [5, -0.3, 2],
    color: "#ff6b35",
    status: "En Route"
  },
  {
    id: "DEBRIS",
    name: "Debris Field Alpha",
    type: "debris",
    position: [4, 0, -1],
    color: "#ff4444", 
    status: "Tracking"
  }
];

export default function SpaceVisualization() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedTarget, setSelectedTarget] = useState<MissionTarget | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">3D Mission Tracker</h2>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? "Pause" : "Play"}
          </Button>
          <Button variant="ghost" size="sm">
            <RotateCcw className="w-4 h-4" />
            Reset View
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-4 bg-gradient-card border-primary/20 h-96">
            <Canvas camera={{ position: [10, 5, 10], fov: 60 }}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                
                <Stars 
                  radius={100} 
                  depth={50} 
                  count={5000} 
                  factor={4} 
                  saturation={0.5} 
                  fade={true}
                />
                
                <Earth />
                <Moon />
                <DebrisField />
                
                {missionTargets.map(target => (
                  <Spacecraft 
                    key={target.id}
                    position={target.position}
                    color={target.color}
                    label={target.name}
                  />
                ))}
                
                <OrbitControls 
                  enableZoom={true}
                  enablePan={true}
                  enableRotate={true}
                  autoRotate={isPlaying}
                  autoRotateSpeed={0.5}
                />
              </Suspense>
            </Canvas>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-4 bg-gradient-card border-accent/20">
            <h3 className="font-semibold mb-3 text-accent">Mission Targets</h3>
            <div className="space-y-3">
              {missionTargets.map(target => (
                <motion.div
                  key={target.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                    selectedTarget?.id === target.id 
                      ? "bg-accent/20 border-accent shadow-glow-accent" 
                      : "bg-card/50 border-border/50 hover:bg-accent/10"
                  }`}
                  onClick={() => setSelectedTarget(target)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      {target.type === 'station' && <Satellite className="w-4 h-4 text-success" />}
                      {target.type === 'mission' && <Navigation className="w-4 h-4 text-primary" />}
                      {target.type === 'debris' && <Zap className="w-4 h-4 text-destructive" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                          {target.name}
                        </span>
                        <Badge 
                          variant="outline" 
                          className="text-xs"
                          style={{ borderColor: target.color, color: target.color }}
                        >
                          {target.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {selectedTarget && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="p-4 bg-gradient-card border-primary/30 shadow-glow">
                <h3 className="font-semibold mb-3 text-primary">Target Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium text-foreground">{selectedTarget.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium capitalize text-foreground">{selectedTarget.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge style={{ backgroundColor: `${selectedTarget.color}20`, color: selectedTarget.color, borderColor: selectedTarget.color }}>
                      {selectedTarget.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Position</p>
                    <p className="font-mono text-xs text-accent">
                      X: {selectedTarget.position[0].toFixed(1)} 
                      Y: {selectedTarget.position[1].toFixed(1)} 
                      Z: {selectedTarget.position[2].toFixed(1)}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  <Globe className="w-3 h-3 mr-2" />
                  Track Target
                </Button>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}