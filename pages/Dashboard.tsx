import React from 'react';
import { Activity, ArrowRight, Droplets, Flame, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { BadgeCard } from '../components/BadgeCard';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, targets, log, streak, badges } = useApp();
  const consumedCalories = log.reduce((total, meal) => total + meal.calories, 0);
  const remainingCalories = Math.max(0, targets.calories - consumedCalories);
  const progress = targets.calories > 0 ? Math.min(100, (consumedCalories / targets.calories) * 100) : 0;
  const mealData = [...log].reverse().slice(-8).map((meal) => ({
    label: new Date(meal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    calories: meal.calories,
  }));

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-white">Dashboard</h2>
          <p className="text-gray-400">Welcome back, <span className="text-gold">{user.name}</span>.</p>
        </div>
        <div className="bg-gold/10 border border-gold/20 rounded-xl px-4 py-2 flex items-center gap-3">
          <div className="p-2 bg-gold text-obsidian rounded-full shadow-gold-glow"><Flame size={18} fill="currentColor" /></div>
          <div><div className="text-xs text-gold uppercase font-bold tracking-wider">Streak</div><div className="text-xl font-display font-bold text-white leading-none">{streak} days</div></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Daily calorie target" value={`${consumedCalories} / ${targets.calories}`} subtext={`${Math.round(progress)}% completed`} color={consumedCalories > targets.calories ? 'text-crimson-light' : 'text-gold'} />
        <MetricCard label="Water" value="Not tracked" subtext={`${targets.water.toLocaleString()} ml reference target`} color="text-blue-400" />
        <MetricCard label="Recovery" value="Not tracked" subtext="Module not implemented" color="text-gray-400" />
        <MetricCard label="Training" value="Not tracked" subtext="Module not implemented" color="text-gray-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Meal calories today">
            {mealData.length > 0 ? (
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mealData}>
                    <XAxis dataKey="label" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} hide />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#18181B', borderColor: '#FFD34A', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                    <Bar dataKey="calories" radius={[4, 4, 0, 0]}>
                      {mealData.map((entry, index) => <Cell key={`${entry.label}-${index}`} fill={entry.calories > targets.calories * 0.3 ? '#FFD34A' : '#2B2A2A'} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : <div className="h-[250px] flex items-center justify-center text-gray-500">Log a meal to populate this chart.</div>}
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <h3 className="md:col-span-2 font-display font-bold text-xl text-white">Badges</h3>
            {badges.map((badge) => <BadgeCard key={badge.id} badge={badge} />)}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-gold/20 to-midnight border border-gold/30 p-6 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-2">Nutrition status</h3>
              <div className="text-3xl font-display font-bold text-gold mb-1">{remainingCalories}</div>
              <p className="text-sm text-gray-400 mb-4">Calories remaining</p>
              <Button onClick={() => navigate('/nutrition')} variant="primary" className="text-sm px-4 py-2 h-auto">Manage logs <ArrowRight size={16} className="ml-2" /></Button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full border-[8px] border-gold/10" />
          </div>

          <Card title="Modules">
            <div className="grid grid-cols-2 gap-3">
              <QuickBtn label="Fitness" icon={Activity} onClick={() => navigate('/fitness')} />
              <QuickBtn label="Hydration" icon={Droplets} onClick={() => navigate('/hydration')} />
              <QuickBtn label="Recovery" icon={TrendingUp} onClick={() => navigate('/sleep')} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, subtext, color }: { label: string; value: string; subtext: string; color: string }) => (
  <Card className="p-5"><div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{label}</div><div className={`text-2xl font-display font-bold ${color} mb-1`}>{value}</div><div className="text-xs text-gray-400">{subtext}</div></Card>
);

const QuickBtn = ({ label, icon: Icon, onClick }: { label: string; icon: LucideIcon; onClick: () => void }) => (
  <button type="button" onClick={onClick} className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 hover:bg-gold/10 hover:border-gold/30 border border-transparent transition-all group"><Icon className="text-gray-400 group-hover:text-gold mb-2" size={24} /><span className="text-xs font-medium text-gray-300 group-hover:text-white">{label}</span></button>
);
