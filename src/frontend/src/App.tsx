import { useState } from 'react';
import { Scene3D } from './components/Scene3D';
import { ControlPanel } from './components/ControlPanel';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';
import { useWallpaperConfig } from './hooks/useWallpaperConfig';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [showHero, setShowHero] = useState(true);
  const wallpaperConfig = useWallpaperConfig();

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      {showHero && <HeroSection onGetStarted={() => setShowHero(false)} />}
      
      {!showHero && (
        <div className="flex h-full w-full">
          {/* Main 3D Canvas Area */}
          <div className="flex-1 relative">
            <Scene3D config={wallpaperConfig.config} />
          </div>

          {/* Control Panel */}
          <ControlPanel 
            config={wallpaperConfig.config}
            updateConfig={wallpaperConfig.updateConfig}
          />
        </div>
      )}

      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
