'use client';

import React from 'react';
import { Coffee as CoffeeType } from '../types/coffee';

interface CoffeeCupVisualizationProps {
  coffee: CoffeeType;
  className?: string;
  showLabels?: boolean;
  animated?: boolean;
}

export default function CoffeeCupVisualization({
  coffee,
  className = '',
  showLabels = true,
  animated = true,
}: CoffeeCupVisualizationProps) {
  // Sort layers from top to bottom if they aren't already, but we assume the data array is structured top-to-bottom.
  const layers = coffee.layers;

  return (
    <div className={`relative flex flex-col items-center justify-center p-6 ${className}`}>
      {/* Floating Steam (only if espresso/hot coffee) */}
      <div className="absolute -top-4 flex gap-4 text-coffee-cream/45">
        <span className={`h-8 w-1 rounded-full bg-coffee-cream/20 ${animated ? 'animate-steam' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }} />
        <span className={`h-12 w-1 rounded-full bg-coffee-cream/35 ${animated ? 'animate-steam' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }} />
        <span className={`h-6 w-1 rounded-full bg-coffee-cream/15 ${animated ? 'animate-steam' : 'opacity-0'}`} style={{ animationDelay: '1.1s' }} />
      </div>

      {/* The Transparent Cup Glass */}
      <div className="relative flex h-48 w-44 flex-col justify-end overflow-hidden rounded-b-[50px] rounded-t-[8px] border-[4px] border-coffee-dark/80 bg-coffee-white/20 p-0.5 shadow-xl sm:h-56 sm:w-52">
        
        {/* Render Layers from top to bottom */}
        {layers.map((layer, index) => {
          // Adjust animations based on index for a natural fluid feeling
          const animationDelayClass = index === 0 ? '0s' : index === 1 ? '1.5s' : '0.7s';
          const animationClass = animated ? (index % 2 === 0 ? 'animate-wave' : 'animate-wave-slow') : '';

          return (
            <div
              key={`${coffee.id}-layer-${index}`}
              className={`relative w-full flex flex-col items-center justify-center transition-all duration-700 select-none ${layer.colorClass} ${animationClass}`}
              style={{
                height: `${layer.percentage}%`,
                animationDelay: animationDelayClass,
              }}
            >
              {showLabels && (
                <div className="text-center px-1">
                  <span className={`block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${layer.textColorClass || 'text-coffee-dark/80'}`}>
                    {layer.name}
                  </span>
                  <span className={`block text-[8px] opacity-75 font-semibold leading-none ${layer.textColorClass || 'text-coffee-dark/80'}`}>
                    {layer.percentage}%
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {/* Cup Glass Highlight/Reflection Layer */}
        <div className="absolute inset-y-0 left-2 w-1.5 bg-white/25 blur-[0.5px] rounded-full pointer-events-none" />
        <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-white/10 blur-[1px] pointer-events-none" />

        {/* The Handle */}
        <div className="absolute top-[28%] -right-7 h-20 w-8 -translate-y-1/2 rounded-r-2xl border-[4px] border-coffee-dark/80 bg-transparent pointer-events-none" />
      </div>

      {/* The Saucer */}
      <div className="mt-2 h-3.5 w-52 sm:w-60 rounded-full border-t border-coffee-cream/30 bg-gradient-to-b from-coffee-dark/90 to-coffee-dark/95 shadow-md shadow-coffee-dark/15" />
    </div>
  );
}
