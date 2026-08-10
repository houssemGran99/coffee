'use client';

import React, { useEffect } from 'react';
import { Coffee as CoffeeType } from '../types/coffee';
import CoffeeCupVisualization from './CoffeeCupVisualization';
import { X, Check, BookOpen, Heart, Flame, Droplet, Cloud, PocketKnife } from 'lucide-react';

interface CoffeeDetailModalProps {
  coffee: CoffeeType | null;
  onClose: () => void;
}

export default function CoffeeDetailModal({ coffee, onClose }: CoffeeDetailModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (coffee) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [coffee]);

  if (!coffee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-coffee-dark/60 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-10 flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-coffee-cream/20 bg-coffee-white shadow-2xl transition-all duration-300 animate-scale-up md:h-auto">
        
        {/* Header (Sticky on Mobile) */}
        <div className="flex items-center justify-between border-b border-coffee-cream/10 px-6 py-4">
          <div>
            <span className="text-xs font-bold text-coffee-cream uppercase tracking-widest">
              Coffee Recipe & Details
            </span>
            <h3 className="text-2xl font-black text-coffee-dark tracking-tight sm:text-3xl">
              {coffee.name} {coffee.icon}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee-cream/20 bg-coffee-cream-light/35 text-coffee-dark hover:bg-coffee-dark hover:text-white transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Contents */}
        <div className="flex-grow overflow-y-auto p-6 md:grid md:grid-cols-2 md:gap-8 md:items-start">
          
          {/* Left Column: Visual Cup Representation */}
          <div className="flex flex-col items-center justify-center rounded-2xl bg-coffee-bg/40 py-8 border border-coffee-cream/5 md:sticky md:top-0">
            <CoffeeCupVisualization
              coffee={coffee}
              showLabels={true}
              animated={true}
              className="w-full scale-100"
            />
            <div className="mt-4 text-center">
              <span className="inline-block rounded-full bg-coffee-dark px-4 py-1 text-xs font-semibold text-coffee-cream-light">
                Standard Volume: {coffee.servingVolume}
              </span>
            </div>
          </div>

          {/* Right Column: Recipe details */}
          <div className="mt-8 space-y-6 md:mt-0">
            {/* Ingredients / What it contains */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold text-coffee-dark uppercase tracking-wider">
                <PocketKnife className="h-4 w-4 text-coffee-cream" />
                Ingredients & Proportions
              </h4>
              <ul className="mt-3 space-y-2">
                {coffee.contents.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-coffee-medium font-medium">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Preparation Method */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold text-coffee-dark uppercase tracking-wider">
                <BookOpen className="h-4 w-4 text-coffee-cream" />
                How It is Prepared
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-coffee-medium/90 font-medium">
                {coffee.preparation}
              </p>
            </div>

            {/* Taste Profile */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold text-coffee-dark uppercase tracking-wider">
                <Heart className="h-4 w-4 text-coffee-cream" />
                Taste Profile
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-coffee-medium/90 italic font-medium bg-coffee-bg/40 rounded-xl p-3 border-l-4 border-coffee-cream">
                "{coffee.tasteProfile}"
              </p>
            </div>

            {/* Recommended For */}
            <div className="rounded-2xl bg-coffee-cream/10 p-4 border border-coffee-cream/15">
              <h4 className="text-xs font-bold text-coffee-dark uppercase tracking-wider">
                Best For...
              </h4>
              <p className="mt-1.5 text-sm font-semibold text-coffee-dark/95 leading-relaxed">
                {coffee.bestFor}
              </p>
            </div>

            {/* Visual Sliders for Levels */}
            <div className="space-y-3 rounded-2xl border border-coffee-cream/10 bg-coffee-bg/25 p-4">
              <h4 className="text-xs font-bold text-coffee-dark uppercase tracking-wider">
                Composition Metrics
              </h4>
              
              {/* Strength/Intensity */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-coffee-medium">
                  <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-amber-600" /> Coffee Strength</span>
                  <span>{coffee.strengthLabel} ({coffee.intensity}/5)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-coffee-cream-light/60">
                  <div
                    className="h-2 rounded-full bg-amber-600 transition-all duration-1000"
                    style={{ width: `${(coffee.intensity / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Milk */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-coffee-medium">
                  <span className="flex items-center gap-1"><Droplet className="h-3.5 w-3.5 text-orange-400" /> Milk Level</span>
                  <span>{coffee.milkLabel} ({coffee.milkLevel}/5)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-coffee-cream-light/60">
                  <div
                    className="h-2 rounded-full bg-orange-400 transition-all duration-1000"
                    style={{ width: `${(coffee.milkLevel / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Foam */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-coffee-medium">
                  <span className="flex items-center gap-1"><Cloud className="h-3.5 w-3.5 text-stone-400" /> Foam Level</span>
                  <span>{coffee.foamLabel} ({coffee.foamLevel}/5)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-coffee-cream-light/60">
                  <div
                    className="h-2 rounded-full bg-stone-400 transition-all duration-1000"
                    style={{ width: `${(coffee.foamLevel / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
