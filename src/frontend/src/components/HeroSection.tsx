import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(/assets/generated/hero-3d.dim_1920x1080.png)',
          filter: 'brightness(0.7)'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background/80" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Create Stunning 3D Wallpapers</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
          3D Wallpaper
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500">
            Studio
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Design beautiful, customizable 3D wallpapers with real-time rendering. 
          Choose geometries, adjust colors, animate, and export in high resolution.
        </p>
        
        <Button 
          onClick={onGetStarted}
          size="lg"
          className="text-lg px-8 py-6 h-auto"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Start Creating
        </Button>
      </div>
    </div>
  );
}
