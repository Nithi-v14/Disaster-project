import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere } from '@react-three/drei';
import { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Boy = ({ position }: { position: [number, number, number] }) => {
  return (
    <group position={position}>
      {/* Head */}
      <Sphere args={[0.15]} position={[0, 0.35, 0]}>
        <meshStandardMaterial color="#FFDBAC" />
      </Sphere>
      {/* Body */}
      <Box args={[0.2, 0.4, 0.1]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#4169E1" />
      </Box>
      {/* Arms */}
      <Box args={[0.08, 0.25, 0.08]} position={[-0.18, 0.1, 0]}>
        <meshStandardMaterial color="#FFDBAC" />
      </Box>
      <Box args={[0.08, 0.25, 0.08]} position={[0.18, 0.1, 0]}>
        <meshStandardMaterial color="#FFDBAC" />
      </Box>
      {/* Legs */}
      <Box args={[0.08, 0.3, 0.08]} position={[-0.08, -0.4, 0]}>
        <meshStandardMaterial color="#2F4F4F" />
      </Box>
      <Box args={[0.08, 0.3, 0.08]} position={[0.08, -0.4, 0]}>
        <meshStandardMaterial color="#2F4F4F" />
      </Box>
    </group>
  );
};

const Flame = ({ position }: { position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 3) * 0.1;
      meshRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group position={position}>
      <Sphere ref={meshRef} args={[0.3, 8, 6]}>
        <meshStandardMaterial color="#FF4500" emissive="#FF2500" emissiveIntensity={0.5} />
      </Sphere>
      <Sphere args={[0.15, 8, 6]} position={[0, 0.3, 0]}>
        <meshStandardMaterial color="#FF6500" emissive="#FF4500" emissiveIntensity={0.3} />
      </Sphere>
    </group>
  );
};

const Room = () => {
  return (
    <group>
      {/* Floor */}
      <Box args={[8, 0.1, 6]} position={[0, -1, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Walls */}
      <Box args={[0.1, 4, 6]} position={[-4, 1, 0]}>
        <meshStandardMaterial color="#D2691E" />
      </Box>
      <Box args={[0.1, 4, 6]} position={[4, 1, 0]}>
        <meshStandardMaterial color="#D2691E" />
      </Box>
      <Box args={[8, 4, 0.1]} position={[0, 1, -3]}>
        <meshStandardMaterial color="#D2691E" />
      </Box>
      
      {/* Exit door */}
      <Box args={[1.2, 2.5, 0.2]} position={[0, 0.25, 2.9]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      
      {/* Table (safe spot) */}
      <Box args={[2, 0.1, 1]} position={[2, -0.3, -1]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[1.4, -0.7, -1.4]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[2.6, -0.7, -1.4]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[1.4, -0.7, -0.6]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[2.6, -0.7, -0.6]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
    </group>
  );
};

const SafetyGuidance = ({ step }: { step: number }) => {
  const guidance = [
    "Stay low to avoid smoke",
    "Find the nearest exit",
    "Move towards the door",
    "Exit safely!"
  ];

  return (
    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur rounded-lg p-4 max-w-sm">
      <h3 className="font-bold text-destructive mb-2">🔥 Fire Safety Guide</h3>
      <p className="text-sm text-foreground">
        Step {step + 1}: {guidance[step] || "You're safe!"}
      </p>
      {step < 3 && (
        <div className="mt-2 h-2 bg-muted rounded-full">
          <div 
            className="h-full bg-destructive rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const FireSimulation = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [boyPosition, setBoyPosition] = useState<[number, number, number]>([-2, -0.5, -1]);

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      
      // Move boy towards exit
      const positions: [number, number, number][] = [
        [-1, -0.5, -1],
        [0, -0.5, 0],
        [0, -0.5, 1],
        [0, -0.5, 2.5]
      ];
      
      if (positions[currentStep + 1]) {
        setBoyPosition(positions[currentStep + 1]);
      }
    }
  };

  return (
    <Card className="w-full h-[600px] relative overflow-hidden">
      <Canvas camera={{ position: [6, 4, 6], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[2, 4, 2]} intensity={1} color="#FF4500" />
        <pointLight position={[-2, 4, -2]} intensity={0.5} color="#FFD700" />
        
        <Room />
        <Boy position={boyPosition} />
        
        {/* Flames */}
        <Flame position={[-3, -0.3, 1]} />
        <Flame position={[3, -0.3, -2]} />
        <Flame position={[-1, -0.3, 2]} />
        
        {/* Exit sign */}
        <Text
          position={[0, 1.5, 2.8]}
          fontSize={0.3}
          color="#00FF00"
          anchorX="center"
          anchorY="middle"
        >
          EXIT
        </Text>
        
        {/* Safe path indicators */}
        {currentStep > 0 && (
          <Box args={[0.2, 0.02, 0.2]} position={[0, -0.9, 0]}>
            <meshStandardMaterial color="#00FF00" emissive="#00AA00" emissiveIntensity={0.3} />
          </Box>
        )}
        
        {/* <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2} /> */}
        <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2} minDistance={5} maxDistance={20} />
      </Canvas>
      
      <SafetyGuidance step={currentStep} />
      
      <div className="absolute bottom-4 right-4">
        {currentStep < 3 ? (
          <Button onClick={handleNextStep} className="bg-destructive hover:bg-destructive/90">
            Next Step
          </Button>
        ) : (
          <div className="bg-accent/90 backdrop-blur rounded-lg p-4">
            <p className="text-accent-foreground font-bold">🎉 Escaped Safely!</p>
          </div>
        )}
      </div>
    </Card>
  );
};