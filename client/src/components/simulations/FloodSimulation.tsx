import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere, Cylinder } from '@react-three/drei';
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
        <meshStandardMaterial color="#FF6347" />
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
        <meshStandardMaterial color="#4169E1" />
      </Box>
      <Box args={[0.08, 0.3, 0.08]} position={[0.08, -0.4, 0]}>
        <meshStandardMaterial color="#4169E1" />
      </Box>
    </group>
  );
};

const WaterSurface = ({ level }: { level: number }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.MeshStandardMaterial).opacity = 0.6 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <Box ref={meshRef} args={[12, 0.1, 8]} position={[0, level, 0]}>
      <meshStandardMaterial 
        color="#4682B4" 
        transparent 
        opacity={0.6}
        emissive="#1E90FF"
        emissiveIntensity={0.1}
      />
    </Box>
  );
};

const FloodedArea = ({ waterLevel }: { waterLevel: number }) => {
  return (
    <group>
      {/* Ground */}
      <Box args={[12, 0.2, 8]} position={[0, -2, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Water */}
      <WaterSurface level={waterLevel} />
      
      {/* Building (safe high ground) */}
      <Box args={[2, 4, 2]} position={[4, 0, -2]}>
        <meshStandardMaterial color="#696969" />
      </Box>
      <Box args={[2.2, 0.2, 2.2]} position={[4, 2.1, -2]}>
        <meshStandardMaterial color="#A0522D" />
      </Box>
      
      {/* Stairs to building */}
      <Box args={[0.5, 0.2, 1]} position={[2.5, -1.4, -2]}>
        <meshStandardMaterial color="#808080" />
      </Box>
      <Box args={[0.5, 0.4, 1]} position={[3, -1.2, -2]}>
        <meshStandardMaterial color="#808080" />
      </Box>
      <Box args={[0.5, 0.6, 1]} position={[3.5, -1, -2]}>
        <meshStandardMaterial color="#808080" />
      </Box>
      
      {/* Trees */}
      <Cylinder args={[0.2, 0.2, 3]} position={[-3, -0.5, 2]}>
        <meshStandardMaterial color="#8B4513" />
      </Cylinder>
      <Sphere args={[0.8]} position={[-3, 1.5, 2]}>
        <meshStandardMaterial color="#228B22" />
      </Sphere>
      
      <Cylinder args={[0.15, 0.15, 2.5]} position={[2, -0.75, 3]}>
        <meshStandardMaterial color="#8B4513" />
      </Cylinder>
      <Sphere args={[0.6]} position={[2, 1, 3]}>
        <meshStandardMaterial color="#228B22" />
      </Sphere>
      
      {/* Debris (dangerous) */}
      <Box args={[1, 0.3, 0.5]} position={[-1, waterLevel + 0.1, 0]}>
        <meshStandardMaterial color="#A0522D" />
      </Box>
      <Box args={[0.8, 0.2, 0.8]} position={[1, waterLevel + 0.05, 1]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      
      {/* Power lines (dangerous) */}
      <Cylinder args={[0.05, 0.05, 4]} position={[-4, 0, -1]}>
        <meshStandardMaterial color="#2F4F4F" />
      </Cylinder>
      <Box args={[0.1, 0.1, 3]} position={[-4, 2, 0]}>
        <meshStandardMaterial color="#000000" />
      </Box>
    </group>
  );
};

const FloodGuidance = ({ step }: { step: number }) => {
  const guidance = [
    "Stay away from moving water",
    "Avoid electrical hazards and debris", 
    "Move to higher ground immediately",
    "Wait for rescue on safe elevated area"
  ];

  return (
    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur rounded-lg p-4 max-w-sm">
      <h3 className="font-bold text-blue-600 mb-2">🌊 Flood Safety</h3>
      <p className="text-sm text-foreground">
        Step {step + 1}: {guidance[step] || "Stay safe and wait for help!"}
      </p>
      {step < 3 && (
        <div className="mt-2 h-2 bg-muted rounded-full">
          <div 
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const FloodSimulation = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [boyPosition, setBoyPosition] = useState<[number, number, number]>([-2, -1, 0]);
  const [waterLevel, setWaterLevel] = useState(-1.5);

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      
      const positions: [number, number, number][] = [
        [-1, -1, 0],
        [1, -0.5, -1],
        [3, 0, -2],
        [4, 2.3, -2]
      ];
      
      if (currentStep === 0) {
        setWaterLevel(-1);
      } else if (currentStep === 1) {
        setWaterLevel(-0.5);
      }
      
      if (positions[currentStep + 1]) {
        setBoyPosition(positions[currentStep + 1]);
      }
    }
  };

  return (
    <Card className="w-full h-[600px] relative overflow-hidden">
     
      <Canvas camera={{ position: [8, 6, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={0.8} />
        <pointLight position={[0, 3, 0]} intensity={0.3} color="#87CEEB" />
        
        <FloodedArea waterLevel={waterLevel} />
        <Boy position={boyPosition} />
        
        {/* Safe path indicators */}
        {currentStep > 0 && (
          <>
            <Box args={[0.3, 0.05, 0.3]} position={[1, -0.45, -1]}>
              <meshStandardMaterial color="#00FF00" emissive="#00AA00" emissiveIntensity={0.3} />
            </Box>
            <Box args={[0.3, 0.05, 0.3]} position={[2.5, -1.35, -2]}>
              <meshStandardMaterial color="#00FF00" emissive="#00AA00" emissiveIntensity={0.3} />
            </Box>
          </>
        )}
        
        {/* Danger zone indicators */}
        <Box args={[0.5, 0.02, 0.5]} position={[-4, waterLevel + 0.01, -1]}>
          <meshStandardMaterial color="#FF0000" emissive="#AA0000" emissiveIntensity={0.3} />
        </Box>
        <Box args={[0.5, 0.02, 0.5]} position={[-1, waterLevel + 0.01, 0]}>
          <meshStandardMaterial color="#FF0000" emissive="#AA0000" emissiveIntensity={0.3} />
        </Box>
        
        {/* Safe zone text */}
        {currentStep >= 3 && (
          <Text
            position={[4, 3, -2]}
            fontSize={0.3}
            color="#00AA00"
            anchorX="center"
            anchorY="middle"
          >
            SAFE ZONE
          </Text>
        )}
        
        {/* <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2} /> */}
        <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2} minDistance={5} maxDistance={20} />
      </Canvas>
      
      <FloodGuidance step={currentStep} />
      
      <div className="absolute bottom-4 right-4">
        {currentStep < 3 ? (
          <Button onClick={handleNextStep} className="bg-blue-600 hover:bg-blue-700">
            Next Step
          </Button>
        ) : (
          <div className="bg-accent/90 backdrop-blur rounded-lg p-4">
            <p className="text-accent-foreground font-bold">🎉 Reached Safety!</p>
          </div>
        )}
      </div>
    </Card>
  );
};