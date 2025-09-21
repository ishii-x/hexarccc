import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Cpu, 
  AlertTriangle,
  CheckCircle,
  Info,
  Zap,
  User
} from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  priority?: 'low' | 'normal' | 'high' | 'critical';
  category?: 'health' | 'systems' | 'mission' | 'general';
}

const mockMessages: Message[] = [
  {
    id: "1",
    type: "system",
    content: "NEXUS AI Assistant initialized. All systems operational.",
    timestamp: new Date(Date.now() - 300000),
    priority: "normal",
    category: "systems"
  },
  {
    id: "2", 
    type: "ai",
    content: "Good morning, Mission Control. I've completed the pre-flight systems check for Artemis-03. All critical systems are nominal. Fuel levels at 72%, crew health parameters within normal ranges.",
    timestamp: new Date(Date.now() - 240000),
    priority: "normal",
    category: "mission"
  },
  {
    id: "3",
    type: "ai", 
    content: "⚠️ ALERT: Elevated stress levels detected for Elena Volkov (Mission Specialist). Recommend psychological evaluation and possible crew rotation consideration.",
    timestamp: new Date(Date.now() - 120000),
    priority: "high",
    category: "health"
  }
];

const aiResponses = [
  "Analyzing telemetry data... All spacecraft systems operating within normal parameters.",
  "Crew health monitoring shows no anomalies. Vitals are stable across all personnel.",
  "Orbital mechanics calculations complete. Trajectory adjustment window opens in 47 minutes.",
  "Weather satellite data indicates favorable conditions for EVA operations.",
  "Fuel consumption analysis suggests 14% efficiency improvement possible with minor engine adjustments.",
  "Communication blackout window approaching in 2 hours 23 minutes due to solar interference.",
  "Debris tracking system has identified 3 new objects in proximity to ISS orbit. Risk assessment: Low.",
  "Life support systems operating at 98% efficiency. Oxygen recycling nominal.",
  "Recommendation: Schedule maintenance for solar array actuator within next 48 hours."
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Simulate periodic AI updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every interval
        const response = aiResponses[Math.floor(Math.random() * aiResponses.length)];
        const newMessage: Message = {
          id: Date.now().toString(),
          type: "ai",
          content: response,
          timestamp: new Date(),
          priority: Math.random() < 0.1 ? "high" : "normal",
          category: ["health", "systems", "mission", "general"][Math.floor(Math.random() * 4)] as any
        };
        setMessages(prev => [...prev, newMessage]);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
      priority: "normal",
      category: "general"
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsProcessing(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: generateAIResponse(inputValue),
        timestamp: new Date(),
        priority: "normal",
        category: "general"
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 1500);
  };

  const generateAIResponse = (input: string): string => {
    const lower = input.toLowerCase();
    
    if (lower.includes("health") || lower.includes("crew")) {
      return "Current crew health status: 3 members nominal, 1 elevated stress. Elena Volkov showing increased cortisol levels. Recommend rest cycle adjustment.";
    }
    if (lower.includes("fuel") || lower.includes("propulsion")) {
      return "Fuel analysis complete. Current levels: ISS (87%), Artemis (72%), Mars Mission (45%). Artemis on optimal trajectory for lunar insertion.";
    }
    if (lower.includes("system") || lower.includes("status")) {
      return "All critical systems operational. Minor maintenance required on ISS solar array actuator. Mars mission life support at 98% efficiency.";
    }
    if (lower.includes("weather") || lower.includes("solar")) {
      return "Solar activity: Moderate. Next solar storm predicted in 72 hours. Communication blackout possible for 4-6 hours. Preparing backup protocols.";
    }
    
    return "I'm analyzing your request. Based on current mission parameters and telemetry data, I recommend consulting the detailed mission logs for specific procedures.";
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice recognition would be implemented here
  };

  const getPriorityIcon = (priority?: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case 'high': return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'normal': return <Info className="w-4 h-4 text-accent" />;
      default: return <CheckCircle className="w-4 h-4 text-success" />;
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'critical': return "border-destructive/50 bg-destructive/10";
      case 'high': return "border-warning/50 bg-warning/10";
      case 'normal': return "border-accent/30 bg-accent/5";
      default: return "border-success/30 bg-success/5";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">NEXUS AI Assistant</h2>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-success border-success/50 bg-success/10">
                <Cpu className="w-3 h-3 mr-1" />
                Online
              </Badge>
              <span className="text-xs text-muted-foreground">v2.4.7 - Quantum Core</span>
            </div>
          </div>
        </div>
        <Button variant="hologram" size="sm">
          <Zap className="w-4 h-4" />
          Neural Link
        </Button>
      </div>

      <Card className="bg-gradient-card border-primary/20 shadow-glow-accent">
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">AI Processing Status</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="text-center">
              <div className="text-success font-semibold">Neural Net</div>
              <div className="text-muted-foreground">Active</div>
            </div>
            <div className="text-center">
              <div className="text-accent font-semibold">Analysis Engine</div>
              <div className="text-muted-foreground">Processing</div>
            </div>
            <div className="text-center">
              <div className="text-primary font-semibold">Predictive Model</div>
              <div className="text-muted-foreground">Learning</div>
            </div>
          </div>
        </div>

        <ScrollArea className="h-80 p-4" ref={scrollRef}>
          <div className="space-y-3">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.type !== 'user' && (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'ai' ? 'bg-primary/20 border border-primary/30' : 'bg-muted'
                    }`}>
                      {message.type === 'ai' ? (
                        <Bot className="w-4 h-4 text-primary" />
                      ) : (
                        <Cpu className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : ''}`}>
                    <div className={`p-3 rounded-lg border ${
                      message.type === 'user' 
                        ? 'bg-accent/20 border-accent/50 text-foreground ml-auto' 
                        : message.type === 'ai'
                        ? 'bg-primary/10 border-primary/30 text-foreground'
                        : getPriorityColor(message.priority)
                    }`}>
                      <div className="flex items-start gap-2 mb-1">
                        {message.type !== 'user' && getPriorityIcon(message.priority)}
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                        {message.category && (
                          <Badge variant="outline" className="text-xs">
                            {message.category}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {message.type === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-accent" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-primary/10 border border-primary/30 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                    <span className="text-sm text-muted-foreground">AI analyzing...</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border/50">
          <div className="flex gap-2">
            <div className="flex-1 flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask NEXUS about mission status, crew health, systems..."
                className="bg-background/50 border-accent/30 focus:border-accent"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={toggleVoiceInput}
                className={isListening ? "border-destructive text-destructive" : ""}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>
            </div>
            <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isProcessing}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}