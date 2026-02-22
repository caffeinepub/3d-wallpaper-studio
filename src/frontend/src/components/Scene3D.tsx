import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Geometry3D } from './Geometry3D';
import { WallpaperConfig } from '../hooks/useWallpaperConfig';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

interface Scene3DProps {
  config: WallpaperConfig;
}

export interface Scene3DHandle {
  captureImage: (width: number, height: number) => Promise<string>;
}

export const Scene3D = forwardRef<Scene3DHandle, Scene3DProps>(({ config }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useImperativeHandle(ref, () => ({
    captureImage: async (width: number, height: number) => {
      if (!canvasRef.current) throw new Error('Canvas not ready');
      
      const canvas = canvasRef.current;
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) throw new Error('WebGL not available');

      // Create a temporary canvas for high-res capture
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = width;
      tempCanvas.height = height;
      const ctx = tempCanvas.getContext('2d');
      if (!ctx) throw new Error('2D context not available');

      // Draw the current canvas scaled up
      ctx.drawImage(canvas, 0, 0, width, height);
      
      return tempCanvas.toDataURL('image/png');
    }
  }));

  return (
    <Canvas
      ref={canvasRef}
      style={{ 
        background: config.backgroundColor,
        width: '100%',
        height: '100%'
      }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        minDistance={2}
        maxDistance={10}
      />
      
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color={config.secondaryColor} />
      
      {/* Main Geometry */}
      <Geometry3D 
        geometryType={config.geometryType}
        primaryColor={config.primaryColor}
        secondaryColor={config.secondaryColor}
        animationSpeed={config.animationSpeed}
      />
    </Canvas>
  );
});

Scene3D.displayName = 'Scene3D';
