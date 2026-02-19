import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere } from '@react-three/drei';
import { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Boy = ({ position, isUnderTable }: { position: [number, number, number], isUnderTable: boolean }) => {
  return (
    <group position={position}>
      {/* Head */}
      <Sphere args={[0.15]} position={[0, isUnderTable ? 0.15 : 0.35, 0]}>
        <meshStandardMaterial color="#FFDBAC" />
      </Sphere>
      {/* Body */}
      <Box args={[0.2, 0.4, 0.1]} position={[0, isUnderTable ? -0.2 : 0, 0]}>
        <meshStandardMaterial color="#228B22" />
      </Box>
      {/* Arms */}
      <Box args={[0.08, 0.25, 0.08]} position={[-0.18, isUnderTable ? -0.1 : 0.1, 0]}>
        <meshStandardMaterial color="#FFDBAC" />
      </Box>
      <Box args={[0.08, 0.25, 0.08]} position={[0.18, isUnderTable ? -0.1 : 0.1, 0]}>
        <meshStandardMaterial color="#FFDBAC" />
      </Box>
      {/* Legs */}
      <Box args={[0.08, 0.3, 0.08]} position={[-0.08, isUnderTable ? -0.6 : -0.4, 0]}>
        <meshStandardMaterial color="#000080" />
      </Box>
      <Box args={[0.08, 0.3, 0.08]} position={[0.08, isUnderTable ? -0.6 : -0.4, 0]}>
        <meshStandardMaterial color="#000080" />
      </Box>
    </group>
  );
};

const ShakingObject = ({ children, position, shakeIntensity = 1 }: { 
  children: React.ReactNode, 
  position: [number, number, number],
  shakeIntensity?: number 
}) => {
  const meshRef = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    if (meshRef.current) {
      const shake = shakeIntensity * 0.05;
      meshRef.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 10) * shake;
      meshRef.current.position.z = position[2] + Math.cos(state.clock.elapsedTime * 8) * shake;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {children}
    </group>
  );
};

const House = () => {
  return (
    <group>
      {/* Floor */}
      <ShakingObject position={[0, -1, 0]}>
        <Box args={[8, 0.1, 6]}>
          <meshStandardMaterial color="#F5DEB3" />
        </Box>
      </ShakingObject>
      
      {/* Walls */}
      <ShakingObject position={[-4, 1, 0]} shakeIntensity={2}>
        <Box args={[0.2, 4, 6]}>
          <meshStandardMaterial color="#DEB887" />
        </Box>
      </ShakingObject>
      
      <ShakingObject position={[4, 1, 0]} shakeIntensity={2}>
        <Box args={[0.2, 4, 6]}>
          <meshStandardMaterial color="#DEB887" />
        </Box>
      </ShakingObject>
      
      <ShakingObject position={[0, 1, -3]} shakeIntensity={1.5}>
        <Box args={[8, 4, 0.2]}>
          <meshStandardMaterial color="#DEB887" />
        </Box>
      </ShakingObject>
      
      {/* Ceiling */}
      <ShakingObject position={[0, 3, 0]} shakeIntensity={3}>
        <Box args={[8, 0.2, 6]}>
          <meshStandardMaterial color="#8B7355" />
        </Box>
      </ShakingObject>
      
      {/* Sturdy table */}
      <Box args={[2, 0.1, 1.2]} position={[0, -0.3, 0]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[-0.8, -0.7, -0.5]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[0.8, -0.7, -0.5]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[-0.8, -0.7, 0.5]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[0.8, -0.7, 0.5]}>
        <meshStandardMaterial color="#654321" />
      </Box>
      
      {/* Bookshelf (dangerous) */}
      <ShakingObject position={[-3, 0.5, -2]} shakeIntensity={4}>
        <Box args={[0.3, 3, 1]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
      </ShakingObject>
      
      {/* Window (dangerous - glass) */}
      <ShakingObject position={[3.9, 1, 1]} shakeIntensity={3}>
        <Box args={[0.1, 1.5, 1.5]}>
          <meshStandardMaterial color="#87CEEB" transparent opacity={0.7} />
        </Box>
      </ShakingObject>
      
      {/* Falling debris */}
      <ShakingObject position={[-2, 2, 1]} shakeIntensity={5}>
        <Box args={[0.3, 0.3, 0.3]}>
          <meshStandardMaterial color="#A0522D" />
        </Box>
      </ShakingObject>
    </group>
  );
};

const EarthquakeGuidance = ({ step }: { step: number }) => {
  const guidance = [
    "Drop to hands and knees immediately",
    "Take cover under the sturdy table",
    "Hold onto the table and protect your head",
    "Stay under cover until shaking stops"
  ];

  return (
    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur rounded-lg p-4 max-w-sm">
      <h3 className="font-bold text-amber-600 mb-2">🌍 Earthquake Safety</h3>
      <p className="text-sm text-foreground">
        Step {step + 1}: {guidance[step] || "Stay safe and wait!"}
      </p>
      {step < 3 && (
        <div className="mt-2 h-2 bg-muted rounded-full">
          <div 
            className="h-full bg-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const EarthquakeSimulation = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [boyPosition, setBoyPosition] = useState<[number, number, number]>([2, -0.5, 2]);
  const [isUnderTable, setIsUnderTable] = useState(false);

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      
      const positions: [number, number, number][] = [
        [1, -0.5, 1],
        [0, -0.5, 0],
        [0, -0.85, 0],
        [0, -0.85, 0]
      ];
      
      if (currentStep === 1) {
        setIsUnderTable(true);
      }
      
      if (positions[currentStep + 1]) {
        setBoyPosition(positions[currentStep + 1]);
      }
    }
  };

  return (
    <Card className="w-full h-[600px] relative overflow-hidden">
      <Canvas camera={{ position: [6, 4, 6], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[0, 2, 0]} intensity={0.5} color="#FFD700" />
        
        <House />
        <Boy position={boyPosition} isUnderTable={isUnderTable} />
        
        {/* Safe zone indicator under table */}
        {currentStep > 0 && (
          <Box args={[1.8, 0.02, 1]} position={[0, -0.95, 0]}>
            <meshStandardMaterial color="#00FF00" emissive="#00AA00" emissiveIntensity={0.2} />
          </Box>
        )}
        
        {/* Danger zone indicators */}
        <Box args={[0.5, 0.02, 0.5]} position={[-3, -0.95, -2]}>
          <meshStandardMaterial color="#FF0000" emissive="#AA0000" emissiveIntensity={0.2} />
        </Box>
        <Box args={[0.5, 0.02, 0.5]} position={[3.5, -0.95, 1]}>
          <meshStandardMaterial color="#FF0000" emissive="#AA0000" emissiveIntensity={0.2} />
        </Box>
        
        {/* Drop, Cover, Hold text above table */}
        {isUnderTable && (
          <Text
            position={[0, 0.5, 0]}
            fontSize={0.2}
            color="#00AA00"
            anchorX="center"
            anchorY="middle"
          >
            DROP • COVER • HOLD
          </Text>
        )}
        
        <OrbitControls 
          enablePan={true} 
          enableZoom={true}
          maxPolarAngle={Math.PI / 2} 
          minDistance={3} 
          maxDistance={25} 
        />
      </Canvas>
      
      <EarthquakeGuidance step={currentStep} />
      
      <div className="absolute bottom-4 right-4">
        {currentStep < 3 ? (
          <Button onClick={handleNextStep} className="bg-amber-600 hover:bg-amber-700">
            Next Step
          </Button>
        ) : (
          <div className="bg-accent/90 backdrop-blur rounded-lg p-4">
            <p className="text-accent-foreground font-bold">🎉 Stayed Safe!</p>
          </div>
        )}
      </div>
    </Card>
  );
};