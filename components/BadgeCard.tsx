import React from 'react';
import { Badge } from '../types';
import { Award, Lock, Zap, Dumbbell, Flame, Target } from 'lucide-react';

const iconMap: Record<string, any> = {
  Zap,
  Award,
  Dumbbell,
  Flame,
  Target
};

export const BadgeCard: React.FC<{ badge: Badge }> = ({ badge }) => {
  const Icon = iconMap[badge.icon] || Award;

  return (
    <div className={`relative group p-4 rounded-xl border transition-all duration-300 ${
      badge.unlocked 
        ? 'bg-gold/5 border-gold/30 shadow-[0_0_15px_-5px_rgba(255,211,74,0.15)]' 
        : 'bg-white/5 border-white/5 opacity-60 grayscale'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`p-3 rounded-full ${badge.unlocked ? 'bg-gold text-obsidian shadow-gold-glow' : 'bg-white/10 text-gray-500'}`}>
          <Icon size={20} />
        </div>
        <div>
          <h4 className={`font-display font-bold text-sm ${badge.unlocked ? 'text-white' : 'text-gray-500'}`}>
            {badge.name}
          </h4>
          <p className="text-xs text-gray-400 leading-snug mt-1">{badge.description}</p>
          {badge.unlocked && badge.unlockedDate && (
             <div className="mt-2 text-[10px] uppercase tracking-wider text-gold font-medium">
               Unlocked {new Date(badge.unlockedDate).toLocaleDateString()}
             </div>
          )}
        </div>
      </div>
      
      {!badge.unlocked && (
        <div className="absolute top-2 right-2 text-gray-600">
          <Lock size={14} />
        </div>
      )}
    </div>
  );
};