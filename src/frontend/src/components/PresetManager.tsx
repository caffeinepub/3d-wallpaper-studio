import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Upload } from 'lucide-react';
import { WallpaperConfig } from '../hooks/useWallpaperConfig';
import { usePresetManager } from '../hooks/usePresetManager';
import { toast } from 'sonner';

interface PresetManagerProps {
  config: WallpaperConfig;
  onLoadPreset: (config: WallpaperConfig) => void;
}

export function PresetManager({ config, onLoadPreset }: PresetManagerProps) {
  const [presetName, setPresetName] = useState('');
  const { savePreset, loadPreset, checkPresetExists, isSaving, isLoading } = usePresetManager();

  const handleSave = async () => {
    if (!presetName.trim()) {
      toast.error('Please enter a preset name');
      return;
    }

    const exists = await checkPresetExists();
    if (exists) {
      toast.error('You already have a saved preset. Load it first to overwrite.');
      return;
    }

    const success = await savePreset(config);
    if (success) {
      toast.success(`Preset "${presetName}" saved successfully!`);
      setPresetName('');
    } else {
      toast.error('Failed to save preset');
    }
  };

  const handleLoad = async () => {
    const loadedConfig = await loadPreset();
    if (loadedConfig) {
      onLoadPreset(loadedConfig);
      toast.success('Preset loaded successfully!');
    } else {
      toast.error('No preset found or failed to load');
    }
  };

  return (
    <div className="space-y-4">
      <Label className="text-foreground">Preset Management</Label>
      
      <div className="space-y-2">
        <Input
          placeholder="Preset name (for reference)"
          value={presetName}
          onChange={(e) => setPresetName(e.target.value)}
          disabled={isSaving}
        />
        <div className="flex gap-2">
          <Button 
            onClick={handleSave}
            disabled={isSaving || !presetName.trim()}
            variant="outline"
            className="flex-1"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
          <Button 
            onClick={handleLoad}
            disabled={isLoading}
            variant="outline"
            className="flex-1"
          >
            <Upload className="w-4 h-4 mr-2" />
            {isLoading ? 'Loading...' : 'Load'}
          </Button>
        </div>
      </div>
    </div>
  );
}
