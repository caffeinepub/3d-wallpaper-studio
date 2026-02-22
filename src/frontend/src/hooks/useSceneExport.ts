import { useState } from 'react';
import { toast } from 'sonner';

export function useSceneExport() {
  const [isExporting, setIsExporting] = useState(false);

  const exportScene = async () => {
    setIsExporting(true);
    
    try {
      // Find the canvas element
      const canvas = document.querySelector('canvas');
      if (!canvas) {
        throw new Error('Canvas not found');
      }

      // Create a temporary canvas for high-res export
      const tempCanvas = document.createElement('canvas');
      const targetWidth = 1920;
      const targetHeight = 1080;
      tempCanvas.width = targetWidth;
      tempCanvas.height = targetHeight;

      const ctx = tempCanvas.getContext('2d');
      if (!ctx) {
        throw new Error('Could not get 2D context');
      }

      // Draw the current canvas scaled to target resolution
      ctx.drawImage(canvas, 0, 0, targetWidth, targetHeight);

      // Convert to blob and download
      tempCanvas.toBlob((blob) => {
        if (!blob) {
          toast.error('Failed to create image');
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `3d-wallpaper-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        toast.success('Wallpaper exported successfully!');
      }, 'image/png');

    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export wallpaper');
    } finally {
      setIsExporting(false);
    }
  };

  return {
    exportScene,
    isExporting,
  };
}
