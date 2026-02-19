import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Zap, Mountain, Flame, Waves, Clock } from "lucide-react";
import { EarthquakeSimulation } from "@/components/simulations/EarthquakeSimulation";
import { FireSimulation } from "@/components/simulations/FireSimulation";
import { FloodSimulation } from "@/components/simulations/FloodSimulation";
const simulations = [
  {
    id: "earthquake-drill",
    title: "Earthquake Evacuation Drill",
    description: "Practice earthquake response procedures in a virtual school environment",
    icon: <Mountain className="h-8 w-8" />,
    duration: "10 min",
    difficulty: "Beginner",
    participants: "8,420",
  variant: "earthquake",
    isAvailable: true
  },
  {
    id: "fire-escape",
    title: "Fire Emergency Escape",
    description: "Navigate through smoke-filled corridors and practice fire safety protocols",
    icon: <Flame className="h-8 w-8" />,
    duration: "12 min", 
    difficulty: "Intermediate",
    participants: "6,230",
  variant: "fire",
    isAvailable: true
  },
  {
    id: "flood-response",
    title: "Flood Response Simulation",
    description: "Learn flood evacuation procedures and water safety measures",
    icon: <Waves className="h-8 w-8" />,
    duration: "8 min",
    difficulty: "Beginner", 
    participants: "4,100",
  variant: "flood",
    isAvailable: true
  },
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner": return "success";
    case "Intermediate": return "warning";
    case "Advanced": return "destructive";
    default: return "secondary";
  }
};

const getVariantGradient = (variant: string) => {
  switch (variant) {
    case "earthquake": return "from-earthquake/10 to-warning/5";
    case "fire": return "from-fire/10 to-secondary/5";
    case "flood": return "from-flood/10 to-primary/5";
    default: return "from-accent/10 to-primary/5";
  }
};

const Simulation = () => {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [showUnityGame, setShowUnityGame] = useState(false);

  const renderSimulation = () => {
    switch (activeSimulation) {
      case "earthquake-drill":
        return <EarthquakeSimulation />;
      case "fire-escape":
        return <FireSimulation />;
      case "flood-response":
        return <FloodSimulation />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-hero py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <Zap className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Virtual Simulations
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Interactive disaster response simulations to practice life-saving skills in a safe environment
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Info Card */}
        <Card className="mb-12 bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
          <CardContent className="p-8">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gradient-hero rounded-xl">
                <Play className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">How Simulations Work</h2>
                <p className="text-muted-foreground mb-4">
                  Our virtual reality simulations use Unity WebGL technology to create immersive disaster scenarios. 
                  Practice your response skills, earn points, and compete with classmates safely.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Unity WebGL</Badge>
                  <Badge variant="outline">Real-time Scoring</Badge>
                  <Badge variant="outline">Multiplayer Ready</Badge>
                  <Badge variant="outline">Mobile Compatible</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Simulations Grid or Active Simulation */}
        {activeSimulation ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                {simulations.find(s => s.id === activeSimulation)?.title} Simulation
              </h2>
              <Button 
                variant="outline" 
                onClick={() => setActiveSimulation(null)}
              >
                Back to Simulations
              </Button>
            </div>
            {renderSimulation()}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {simulations.map((simulation, index) => (
              <Card
                key={simulation.id}
                className={`group hover:shadow-medium transition-all duration-300 transform hover:scale-[1.02] bg-gradient-to-br ${getVariantGradient(simulation.variant)} border-${simulation.variant}/20 animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl bg-gradient-${simulation.variant} text-white shadow-soft`}>
                      {simulation.icon}
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`${getDifficultyColor(simulation.difficulty) === 'success' ? 'border-success text-success' : 
                                  getDifficultyColor(simulation.difficulty) === 'warning' ? 'border-warning text-warning' : 
                                  'border-secondary text-secondary'}`}
                    >
                      {simulation.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mt-4">{simulation.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {simulation.description}
                  </p>

                  {/* <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{simulation.duration}</span>
                    </div>
                  </div> */}

                  <Button
                    className="w-full mt-4"
                    variant={simulation.variant as "earthquake" | "fire" | "flood" | "link" | "success" | "warning" | "destructive" | "secondary" | "default" | "outline" | "ghost" | "hero" | "emergency"}
                    disabled={!simulation.isAvailable}
                    onClick={() => setActiveSimulation(simulation.id)}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    {simulation.isAvailable ? "Start Simulation" : "Coming Soon"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Unity Integration Info */}
        <Card className="mt-12 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-primary" />
              <span>Unity Model</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 p-4 rounded-lg">
              <code className="text-sm">
                <CardContent className="space-y-4">
                  {showUnityGame ? (
                    <div className="relative">
                      <iframe 
                        src="Project/index.html" 
                        className="w-full h-[600px] rounded-md border"
                        title="Unity Game"
                      />
                      <Button 
                        variant="outline"
                        className="absolute top-2 right-2 bg-background"
                        onClick={() => setShowUnityGame(false)}
                      >
                        Close
                      </Button>
                    </div>
                  ) : (
                    <Button className="w-full mt-4" onClick={() => setShowUnityGame(true)}>
                      <Play className="h-4 w-4 mr-2" />
                      Play
                    </Button>
                  )}
                </CardContent>
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Simulation;