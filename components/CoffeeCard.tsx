'use client';

import React from 'react';
import { Coffee as CoffeeType } from '../types/coffee';
import CoffeeCupVisualization from './CoffeeCupVisualization';
import { ArrowRight, Flame, Droplet, Cloud } from 'lucide-react';

interface CoffeeCardProps {
  coffee: CoffeeType;
  onLearnMore: (coffee: CoffeeType) => void;
}

export default function CoffeeCard({ coffee, onLearnMore }: CoffeeCardProps) {
  // Generate small dots/stars for scales (1 to 5)
  const renderMetric = (level: number, activeColor: string) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              i < Math.round(level) ? activeColor : 'bg-coffee-cream-light/60'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-3xl border border-coffee-cream/15 bg-coffee-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-coffee-dark/5">
      {/* Visual Miniature Cup Preview */}
      <div className="relative flex justify-center bg-gradient-to-b from-coffee-cream-light/20 to-transparent rounded-2xl pt-2 pb-4">
        <CoffeeCupVisualization
          coffee={coffee}
          showLabels={false}
          animated={true}
          className="scale-85 origin-center transition-transform group-hover:scale-90"
        />
        <span className="absolute top-3 right-3 rounded-full bg-coffee-dark/5 px-2 py-0.5 text-[10px] font-bold text-coffee-medium">
          {coffee.servingVolume}
        </span>
      </div>

      {/* Coffee Information */}
      <div className="mt-6 flex-grow">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-coffee-dark group-hover:text-coffee-medium transition-colors">
            {coffee.name}
          </h3>
          <span className="text-xl" role="img" aria-label={coffee.name}>
            {coffee.icon}
          </span>
        </div>
        <p className="mt-2 text-xs font-semibold text-coffee-cream uppercase tracking-wider">
          {coffee.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-coffee-medium/80 line-clamp-3">
          {coffee.description}
        </p>

        {/* Visual Attributes Matrix */}
        <div className="mt-6 space-y-3 rounded-2xl bg-coffee-bg/40 p-4 border border-coffee-cream/5">
          {/* Intensity */}
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-coffee-medium">
              <Flame className="h-3.5 w-3.5 text-amber-600" />
              Intensity
            </span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-coffee-dark text-[11px]">{coffee.strengthLabel}</span>
              {renderMetric(coffee.intensity, 'bg-amber-600')}
            </div>
          </div>

          {/* Milk amount */}
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-coffee-medium">
              <Droplet className="h-3.5 w-3.5 text-orange-400" />
              Milk Amount
            </span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-coffee-dark text-[11px]">{coffee.milkLabel}</span>
              {renderMetric(coffee.milkLevel, 'bg-orange-400')}
            </div>
          </div>

          {/* Foam amount */}
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-coffee-medium">
              <Cloud className="h-3.5 w-3.5 text-stone-400" />
              Foam Amount
            </span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-coffee-dark text-[11px]">{coffee.foamLabel}</span>
              {renderMetric(coffee.foamLevel, 'bg-stone-400')}
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6 pt-4 border-t border-coffee-cream/5">
        <button
          onClick={() => onLearnMore(coffee)}
          className="group/btn flex w-full items-center justify-center gap-2 rounded-2xl bg-coffee-cream-light/60 py-3 text-sm font-semibold text-coffee-dark transition-all duration-300 hover:bg-coffee-dark hover:text-white cursor-pointer shadow-sm hover:shadow-md"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
