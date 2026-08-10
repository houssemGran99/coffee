'use client';

import React from 'react';
import { coffees } from '../data/coffees';
import { Coffee as CoffeeType } from '../types/coffee';
import { ArrowUpRight } from 'lucide-react';

interface CoffeeComparisonProps {
  onSelectCoffee: (coffee: CoffeeType) => void;
}

export default function CoffeeComparison({ onSelectCoffee }: CoffeeComparisonProps) {
  // Helpers to render visually compelling stars or icons for comparison matrix
  const renderStrength = (intensity: number) => {
    return (
      <div className="flex flex-col items-start gap-1">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-xs ${
                i < Math.round(intensity) ? 'text-amber-500 fill-amber-500' : 'text-stone-300'
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-[10px] font-semibold text-coffee-medium capitalize">
          {intensity >= 4.5 ? 'Very Strong' : intensity >= 3 ? 'Strong' : 'Medium'}
        </span>
      </div>
    );
  };

  const renderMilkVisual = (level: number, label: string) => {
    return (
      <div className="flex flex-col items-start gap-1">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-xs transition-all ${
                i < Math.round(level) ? 'text-orange-400 fill-orange-400' : 'text-stone-300'
              }`}
            >
              🥛
            </span>
          ))}
        </div>
        <span className="text-[10px] font-semibold text-coffee-medium">{label}</span>
      </div>
    );
  };

  const renderFoamVisual = (level: number, label: string) => {
    return (
      <div className="flex flex-col items-start gap-1">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-xs ${
                i < Math.round(level) ? 'text-sky-400 fill-sky-400' : 'text-stone-300'
              }`}
            >
              ☁️
            </span>
          ))}
        </div>
        <span className="text-[10px] font-semibold text-coffee-medium">{label}</span>
      </div>
    );
  };

  const renderVolumeVisual = (level: number, label: string, serving: string) => {
    return (
      <div className="flex flex-col items-start gap-1">
        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-stone-200">
          <div
            className="h-full rounded-full bg-coffee-cream"
            style={{ width: `${(level / 5) * 100}%` }}
          />
        </div>
        <span className="text-[10px] font-semibold text-coffee-medium">
          {label} ({serving})
        </span>
      </div>
    );
  };

  return (
    <section id="compare" className="px-6 py-16 sm:px-8 lg:px-12 bg-gradient-to-b from-transparent to-coffee-cream/5">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-black text-coffee-dark tracking-tight sm:text-4xl">
            Side-by-Side Comparison
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-coffee-medium font-medium">
            Scan the core differences in base, strength, milk, volume, and texture to pinpoint your perfect coffee.
          </p>
        </div>

        {/* Table container with horizontal scroll indicator for mobile */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-coffee-cream/15 bg-coffee-white shadow-xl shadow-coffee-dark/5">
          
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-coffee-cream/15 bg-coffee-bg/50 text-xs font-bold uppercase tracking-wider text-coffee-dark">
                  <th className="px-6 py-4">Coffee</th>
                  <th className="px-6 py-4">Base</th>
                  <th className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span>🥛</span> Milk
                    </div>
                  </th>
                  <th className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span>☁️</span> Foam
                    </div>
                  </th>
                  <th className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span>📏</span> Volume
                    </div>
                  </th>
                  <th className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span>⭐</span> Strength
                    </div>
                  </th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-coffee-cream/10 text-sm font-medium text-coffee-medium">
                {coffees.map((coffee) => (
                  <tr
                    key={`compare-${coffee.id}`}
                    className="hover:bg-coffee-bg/25 transition-colors group/row"
                  >
                    {/* Name */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <span className="text-xl" role="img" aria-label={coffee.name}>
                          {coffee.icon}
                        </span>
                        <div>
                          <span className="font-extrabold text-coffee-dark block group-hover/row:text-coffee-medium transition-colors">
                            {coffee.name}
                          </span>
                          <span className="text-[10px] text-coffee-cream uppercase tracking-wide font-semibold block">
                            {coffee.servingVolume}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Coffee Base */}
                    <td className="px-6 py-5">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-coffee-dark/5 px-3 py-1 text-xs font-semibold text-coffee-dark">
                        <span className="h-1.5 w-1.5 rounded-full bg-coffee-dark" />
                        Espresso
                      </div>
                    </td>

                    {/* Milk */}
                    <td className="px-6 py-5">
                      {renderMilkVisual(coffee.milkLevel, coffee.milkLabel)}
                    </td>

                    {/* Foam */}
                    <td className="px-6 py-5">
                      {renderFoamVisual(coffee.foamLevel, coffee.foamLabel)}
                    </td>

                    {/* Volume */}
                    <td className="px-6 py-5">
                      {renderVolumeVisual(coffee.volumeLevel, coffee.volumeLabel, coffee.servingVolume)}
                    </td>

                    {/* Strength */}
                    <td className="px-6 py-5">
                      {renderStrength(coffee.intensity)}
                    </td>

                    {/* Action button */}
                    <td className="px-6 py-5 text-right">
                      <button
                        onClick={() => onSelectCoffee(coffee)}
                        className="inline-flex items-center gap-1 rounded-full bg-coffee-cream-light/60 px-3 py-1.5 text-xs font-bold text-coffee-dark hover:bg-coffee-dark hover:text-white transition-all cursor-pointer shadow-sm hover:shadow"
                      >
                        Inspect
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer / Swipe Indicator for mobile */}
          <div className="bg-coffee-bg/35 px-6 py-3 border-t border-coffee-cream/10 flex justify-between items-center text-[10px] font-semibold text-coffee-medium/70">
            <span>Comparison Matrix v1.0</span>
            <span className="sm:hidden block">← Swipe horizontally to see more info →</span>
          </div>

        </div>
      </div>
    </section>
  );
}
