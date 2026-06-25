import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTheme } from '../../hooks/useTheme';

function FloatingObjects() {
  const meshRef = useRef();
  const objRef1 = useRef();
  const objRef2 = useRef();
  const { isDarkMode } = useTheme();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.12;
      meshRef.current.rotation.y = time * 0.15;
      meshRef.current.position.y = Math.sin(time * 0.5) * 0.15;
    }
    
    if (objRef1.current) {
      objRef1.current.rotation.x = time * 0.2;
      objRef1.current.rotation.y = -time * 0.25;
      objRef1.current.position.y = Math.cos(time * 0.6) * 0.2;
    }

    if (objRef2.current) {
      objRef2.current.rotation.y = -time * 0.15;
      objRef2.current.rotation.z = time * 0.2;
      objRef2.current.position.y = Math.sin(time * 0.7) * 0.1;
    }
  });

  const accentColor1 = isDarkMode ? "#7c6aff" : "#5b48f5";
  const accentColor2 = isDarkMode ? "#a78bfa" : "#7c6aff";
  const wireframeColor = isDarkMode ? "#2e3350" : "#d8daea";

  return (
    <group ref={meshRef}>
      {/* Central Rotating Wireframe Sphere */}
      <mesh>
        <sphereGeometry args={[1.6, 20, 20]} />
        <meshBasicMaterial color={wireframeColor} wireframe={true} transparent={true} opacity={0.2} />
      </mesh>
      
      {/* Floating cube wireframe */}
      <group ref={objRef1} position={[2.2, 0.8, -1]}>
        <mesh>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshBasicMaterial color={accentColor1} wireframe={true} transparent={true} opacity={0.7} />
        </mesh>
      </group>
      
      {/* Floating torus ring */}
      <group ref={objRef2} position={[-2.2, -0.8, 1]}>
        <mesh>
          <torusGeometry args={[0.35, 0.1, 10, 24]} />
          <meshBasicMaterial color={accentColor2} transparent={true} opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function Particles({ mouse }) {
  const pointsRef = useRef();
  
  const particlesCount = 700;
  const positions = useMemo(() => {
    const coords = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const dist = 3.2 + Math.random() * 2.2;
      
      coords[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      coords[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      coords[i * 3 + 2] = dist * Math.cos(phi);
    }
    return coords;
  }, []);

  const { isDarkMode } = useTheme();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.x = time * 0.015 - mouse.y * 0.08;
      pointsRef.current.rotation.y = time * 0.015 + mouse.x * 0.08;
    }
  });

  const particleColor = isDarkMode ? "#a78bfa" : "#5b48f5";

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={particleColor}
        size={0.035}
        sizeAttenuation={true}
        transparent={true}
        opacity={isDarkMode ? 0.55 : 0.35}
        depthWrite={false}
      />
    </points>
  );
}

export const HeroCanvas = ({ mouse }) => {
  return (
    <div className="w-full h-[320px] sm:h-[420px] md:h-[500px] absolute inset-0 md:relative z-0 md:z-10 pointer-events-none md:pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 55 }} gl={{ antialias: true }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[8, 8, 8]} intensity={0.8} />
        <FloatingObjects />
        <Particles mouse={mouse} />
      </Canvas>
    </div>
  );
};
