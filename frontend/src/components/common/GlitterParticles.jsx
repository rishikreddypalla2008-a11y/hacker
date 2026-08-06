import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export const GlitterParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Sparkle Particles */}
      <div className="absolute top-16 left-12 text-purple-400/40 animate-star-1">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="absolute top-36 right-20 text-pink-400/40 animate-star-2">
        <Star className="w-4 h-4 fill-pink-400/30" />
      </div>
      <div className="absolute top-2/3 left-1/4 text-teal-400/40 animate-star-3">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="absolute bottom-20 right-1/3 text-amber-300/40 animate-star-1">
        <Star className="w-5 h-5 fill-amber-300/30" />
      </div>
      <div className="absolute top-1/3 right-12 text-cyan-400/40 animate-star-2">
        <Sparkles className="w-4 h-4" />
      </div>

      {/* Ambient Pulsing Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
    </div>
  );
};

export default GlitterParticles;
