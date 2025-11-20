import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Activity, Shield, Zap, Heart } from 'lucide-react';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-crimson/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="z-10 text-center max-w-4xl px-6">
        <div className="mb-6 inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-medium uppercase tracking-[0.2em]">
          System Online
        </div>
        
        <h1 className="font-display font-bold text-6xl md:text-8xl text-white mb-6 tracking-tight">
          ONE-X <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-dim">HEALTH</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light max-w-2xl mx-auto">
          The unified cockpit for your biological engine. Monitor, analyze, and optimize your performance in real-time.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-24">
          <Button onClick={() => navigate('/dashboard')} className="min-w-[200px] text-lg py-4">
            Enter Cockpit
          </Button>
          <Button onClick={() => navigate('/nutrition')} variant="secondary" className="min-w-[200px] text-lg py-4">
            Explore Modules
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full max-w-6xl mx-auto">
            <FeatureCard icon={Zap} title="Nutrition Engine" desc="Precision macro tracking & BMR logic" />
            <FeatureCard icon={Activity} title="Fitness Tracker" desc="Workload & volume analytics" />
            <FeatureCard icon={Shield} title="Recovery" desc="Sleep & readiness scores" />
            <FeatureCard icon={Heart} title="Biometrics" desc="Body stats & health trends" />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/30 transition-colors text-left backdrop-blur-sm group">
    <Icon className="text-gold mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />
    <h3 className="font-display font-bold text-white mb-2">{title}</h3>
    <p className="text-sm text-gray-400">{desc}</p>
  </div>
);
