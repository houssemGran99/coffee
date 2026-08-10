'use client';

import React, { useState } from 'react';
import CoffeeCard from '../components/CoffeeCard';
import CoffeeComparison from '../components/CoffeeComparison';
import CoffeeDetailModal from '../components/CoffeeDetailModal';
import { coffees } from '../data/coffees';
import { Coffee as CoffeeType } from '../types/coffee';
import { Heart, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeType | null>(null);

  const handleLearnMore = (coffee: CoffeeType) => {
    setSelectedCoffee(coffee);
  };

  const handleCloseModal = () => {
    setSelectedCoffee(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-coffee-bg">
      {/* Main Content Areas */}
      <main className="flex-grow pt-12 sm:pt-20">

        {/* Explore Cards Section */}
        <section id="explore" className="px-6 pb-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            {/* Section Title */}
            <div className="text-center">
              <h2 className="text-3xl font-black text-coffee-dark tracking-tight sm:text-4xl">
                Explore the Coffee Drinks
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-coffee-medium font-medium">
                Click "Learn More" on any drink card to view details, ingredient layers, and recipes.
              </p>
            </div>

            {/* Coffee Cards Grid */}
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {coffees.map((coffee) => (
                <CoffeeCard
                  key={coffee.id}
                  coffee={coffee}
                  onLearnMore={handleLearnMore}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <CoffeeComparison onSelectCoffee={handleLearnMore} />
        
        {/* Features / Why Coffee Guide section */}
        <section className="px-6 py-16 sm:px-8 lg:px-12 bg-coffee-white border-t border-coffee-cream/10">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="flex flex-col items-center text-center p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coffee-cream/10 text-coffee-cream mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-coffee-dark">Visual Education</h4>
                <p className="mt-2 text-xs text-coffee-medium/90 leading-relaxed">
                  Understand portions, recipes, and compositions at a glance through our live cup layer graphics.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coffee-cream/10 text-coffee-cream mb-4">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-coffee-dark">Accurate Proportions</h4>
                <p className="mt-2 text-xs text-coffee-medium/90 leading-relaxed">
                  All recipe ratios are designed around authentic Italian barista standard measurements.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>



      {/* Dedicated Detail Modal Overlay */}
      <CoffeeDetailModal
        coffee={selectedCoffee}
        onClose={handleCloseModal}
      />
    </div>
  );
}
