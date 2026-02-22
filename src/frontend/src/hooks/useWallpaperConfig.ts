import { useState } from 'react';

export interface WallpaperConfig {
  geometryType: 'sphere' | 'cube' | 'torus' | 'abstract';
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  animationSpeed: number;
}

const DEFAULT_CONFIG: WallpaperConfig = {
  geometryType: 'sphere',
  primaryColor: '#ff6b35',
  secondaryColor: '#f7931e',
  backgroundColor: '#1a1a2e',
  animationSpeed: 1.0,
};

export function useWallpaperConfig() {
  const [config, setConfig] = useState<WallpaperConfig>(DEFAULT_CONFIG);

  const updateConfig = (updates: Partial<WallpaperConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return {
    config,
    updateConfig,
    resetConfig,
  };
}
