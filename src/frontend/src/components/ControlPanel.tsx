import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { WallpaperConfig } from '../hooks/useWallpaperConfig';
import { PresetManager } from './PresetManager';
import { useSceneExport } from '../hooks/useSceneExport';
import { Download, Palette, Box, Settings } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface ControlPanelProps {
  config: WallpaperConfig;
  updateConfig: (updates: Partial<WallpaperConfig>) => void;
}

export function ControlPanel({ config, updateConfig }: ControlPanelProps) {
  const { exportScene, isExporting } = useSceneExport();

  const handleExport = async () => {
    await exportScene();
  };

  return (
    <div className="w-80 bg-card border-l border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary" />
          Controls
        </h2>
        <p className="text-sm text-muted-foreground mt-1">Customize your 3D wallpaper</p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Geometry Type */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-foreground">
              <Box className="w-4 h-4" />
              Geometry Type
            </Label>
            <Select 
              value={config.geometryType} 
              onValueChange={(value) => updateConfig({ geometryType: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sphere">Sphere</SelectItem>
                <SelectItem value="cube">Cube</SelectItem>
                <SelectItem value="torus">Torus</SelectItem>
                <SelectItem value="abstract">Abstract</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Colors */}
          <div className="space-y-4">
            <Label className="flex items-center gap-2 text-foreground">
              <Palette className="w-4 h-4" />
              Colors
            </Label>
            
            <div className="space-y-2">
              <Label htmlFor="primary-color" className="text-sm text-muted-foreground">
                Primary Color
              </Label>
              <div className="flex gap-2">
                <Input
                  id="primary-color"
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => updateConfig({ primaryColor: e.target.value })}
                  className="h-10 w-20 cursor-pointer"
                />
                <Input
                  type="text"
                  value={config.primaryColor}
                  onChange={(e) => updateConfig({ primaryColor: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondary-color" className="text-sm text-muted-foreground">
                Secondary Color
              </Label>
              <div className="flex gap-2">
                <Input
                  id="secondary-color"
                  type="color"
                  value={config.secondaryColor}
                  onChange={(e) => updateConfig({ secondaryColor: e.target.value })}
                  className="h-10 w-20 cursor-pointer"
                />
                <Input
                  type="text"
                  value={config.secondaryColor}
                  onChange={(e) => updateConfig({ secondaryColor: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bg-color" className="text-sm text-muted-foreground">
                Background Color
              </Label>
              <div className="flex gap-2">
                <Input
                  id="bg-color"
                  type="color"
                  value={config.backgroundColor}
                  onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                  className="h-10 w-20 cursor-pointer"
                />
                <Input
                  type="text"
                  value={config.backgroundColor}
                  onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Animation Speed */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label className="text-foreground">Animation Speed</Label>
              <span className="text-sm text-muted-foreground">{config.animationSpeed.toFixed(1)}x</span>
            </div>
            <Slider
              value={[config.animationSpeed]}
              onValueChange={([value]) => updateConfig({ animationSpeed: value })}
              min={0}
              max={3}
              step={0.1}
              className="w-full"
            />
          </div>

          <Separator />

          {/* Preset Manager */}
          <PresetManager config={config} onLoadPreset={updateConfig} />
        </div>
      </ScrollArea>

      {/* Export Button */}
      <div className="p-6 border-t border-border">
        <Button 
          onClick={handleExport}
          disabled={isExporting}
          className="w-full"
          size="lg"
        >
          <Download className="w-4 h-4 mr-2" />
          {isExporting ? 'Exporting...' : 'Export Wallpaper'}
        </Button>
      </div>
    </div>
  );
}
