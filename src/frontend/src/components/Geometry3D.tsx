import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Geometry3DProps {
  geometryType: 'sphere' | 'cube' | 'torus' | 'abstract';
  primaryColor: string;
  secondaryColor: string;
  animationSpeed: number;
}

export function Geometry3D({ geometryType, primaryColor, secondaryColor, animationSpeed }: Geometry3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * animationSpeed * 0.5;
      meshRef.current.rotation.y += delta * animationSpeed;
    }
    if (groupRef.current && geometryType === 'abstract') {
      groupRef.current.rotation.y += delta * animationSpeed * 0.3;
    }
  });

  const renderGeometry = () => {
    switch (geometryType) {
      case 'sphere':
        return (
          <mesh ref={meshRef}>
            <sphereGeometry args={[1.5, 64, 64]} />
            <meshStandardMaterial 
              color={primaryColor} 
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        );
      
      case 'cube':
        return (
          <mesh ref={meshRef}>
            <boxGeometry args={[2, 2, 2]} />
            <meshStandardMaterial 
              color={primaryColor}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        );
      
      case 'torus':
        return (
          <mesh ref={meshRef}>
            <torusGeometry args={[1.2, 0.5, 32, 100]} />
            <meshStandardMaterial 
              color={primaryColor}
              metalness={0.8}
              roughness={0.1}
            />
          </mesh>
        );
      
      case 'abstract':
        return (
          <group ref={groupRef}>
            <mesh position={[0, 0, 0]} ref={meshRef}>
              <icosahedronGeometry args={[1.5, 1]} />
              <meshStandardMaterial 
                color={primaryColor}
                wireframe={false}
                metalness={0.9}
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <icosahedronGeometry args={[1.7, 0]} />
              <meshStandardMaterial 
                color={secondaryColor}
                wireframe={true}
                opacity={0.3}
                transparent={true}
              />
            </mesh>
          </group>
        );
      
      default:
        return null;
    }
  };

  return <>{renderGeometry()}</>;
}
