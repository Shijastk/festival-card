
import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import { ParticipantData } from '../types';

interface CardPreviewProps {
  data: ParticipantData;
}

export interface CardPreviewHandle {
  getCanvas: () => Promise<HTMLCanvasElement | null>;
}

const CardPreview = forwardRef<CardPreviewHandle, CardPreviewProps>(({ data }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useImperativeHandle(ref, () => ({
    getCanvas: () => {
      return new Promise<HTMLCanvasElement | null>((resolve) => {
        const canvas = canvasRef.current;
        if (!canvas) {
          resolve(null);
          return;
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        // Instagram 4:5 Dimensions (1080x1350)
        canvas.width = 1080;
        canvas.height = 1350;

        // Load the custom card template
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          // Draw the card template as background (scaled to 4:5 ratio)
          ctx.drawImage(img, 0, 0, 1080, 1350);

          // Now draw the participant's name in the white area (bottom section)
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          // Participant Name - positioned in the white area
          ctx.fillStyle = '#000000'; // Black text for white background
          ctx.font = 'bold 120px "Plus Jakarta Sans", Arial, sans-serif';
          const nameText = data.name.toUpperCase() || 'YOUR NAME';

          // Position the name in the white area (adjusted for 4:5 ratio)
          ctx.fillText(nameText, 540, 1050);

          resolve(canvas);
        };

        img.onerror = () => {
          console.error('Failed to load card template');
          // Fallback: create a simple background
          ctx.fillStyle = '#f0f0f0';
          ctx.fillRect(0, 0, 1080, 1350);

          ctx.fillStyle = '#000000';
          ctx.font = 'bold 120px "Plus Jakarta Sans", Arial, sans-serif';
          ctx.textAlign = 'center';
          const nameText = data.name.toUpperCase() || 'YOUR NAME';
          ctx.fillText(nameText, 540, 1050);

          resolve(canvas);
        };

        img.src = '/participant-card-template.jpg';
      });
    }
  }));

  return (
    <div className="relative group max-w-md mx-auto lg:max-w-none">
      {/* Visual Preview (HTML) */}
      <div
        ref={containerRef}
        className="w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 relative transition-transform duration-500 group-hover:scale-[1.01]"
        style={{
          backgroundImage: 'url(/participant-card-template.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          aspectRatio: '4/5'
        }}
      >
        {/* Participant Name Overlay - positioned in the white area */}
        <div className="absolute inset-0 flex items-end justify-center pb-[22%]">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-black uppercase tracking-tight px-8 text-center">
            {data.name || 'YOUR NAME'}
          </h1>
        </div>
      </div>

      {/* Hidden Canvas for High-Res Export */}
      <canvas ref={canvasRef} className="hidden" />

      <div className="mt-6 flex justify-between items-center text-[10px] text-white/40 uppercase tracking-widest font-bold">
        <span>INSTAGRAM 4:5 RATIO (1080x1350)</span>
        <span>HQ PNG EXPORT</span>
      </div>
    </div>
  );
});

export default CardPreview;
