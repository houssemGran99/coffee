export interface CoffeeLayer {
  name: string;
  percentage: number; // e.g., 20 for 20%
  colorClass: string; // Tailwind color class for layer rendering
  textColorClass?: string; // Optional text color for label in the cup
}

export interface Coffee {
  id: string;
  name: string;
  tagline: string;
  description: string;
  servingVolume: string;
  intensity: number; // 1-5 scale
  milkLevel: number; // 1-5 scale
  foamLevel: number; // 1-5 scale
  volumeLevel: number; // 1-5 scale
  strengthLabel: string;
  milkLabel: string;
  foamLabel: string;
  volumeLabel: string;
  contents: string[];
  preparation: string;
  tasteProfile: string;
  bestFor: string;
  icon: string; // Emoji or reference string
  layers: CoffeeLayer[];
}
