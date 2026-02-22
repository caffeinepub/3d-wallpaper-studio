import { useState } from 'react';
import { useActor } from './useActor';
import { WallpaperConfig } from './useWallpaperConfig';
import { toast } from 'sonner';

export function usePresetManager() {
  const { actor } = useActor();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const serializeConfig = (config: WallpaperConfig): Uint8Array => {
    const jsonString = JSON.stringify(config);
    const encoder = new TextEncoder();
    return encoder.encode(jsonString);
  };

  const deserializeConfig = (data: Uint8Array): WallpaperConfig | null => {
    try {
      const decoder = new TextDecoder();
      const jsonString = decoder.decode(data);
      return JSON.parse(jsonString) as WallpaperConfig;
    } catch (error) {
      console.error('Failed to deserialize config:', error);
      return null;
    }
  };

  const savePreset = async (config: WallpaperConfig): Promise<boolean> => {
    if (!actor) {
      toast.error('Please login to save presets');
      return false;
    }

    setIsSaving(true);
    try {
      const serialized = serializeConfig(config);
      await actor.storePreset(serialized);
      return true;
    } catch (error) {
      console.error('Failed to save preset:', error);
      if (error instanceof Error && error.message.includes('already exists')) {
        toast.error('Preset already exists. Load it first to overwrite.');
      }
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const loadPreset = async (): Promise<WallpaperConfig | null> => {
    if (!actor) {
      toast.error('Please login to load presets');
      return null;
    }

    setIsLoading(true);
    try {
      const data = await actor.getPreset();
      const config = deserializeConfig(data);
      return config;
    } catch (error) {
      console.error('Failed to load preset:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const checkPresetExists = async (): Promise<boolean> => {
    if (!actor) return false;
    
    try {
      return await actor.isPresetStored();
    } catch (error) {
      console.error('Failed to check preset:', error);
      return false;
    }
  };

  return {
    savePreset,
    loadPreset,
    checkPresetExists,
    isSaving,
    isLoading,
  };
}
