import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BadgeCard } from '../components/BadgeCard';
import { ArrowRight, TrendingUp, Activity, Droplets, Flame } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, targets, log, streak, badges } = useApp();

  if (!targets) return null;

  // Calculate quick stats
  const consumedCals = log.reduce((acc, curr) => acc + curr.calories, 0);
  const remainingCals = Math.max(0, targets.calories - consumedCals);
  const progress = Math.min(100, (consumedCals / targets.calories) * 100);

  // Mock Activity Data for chart
  const activityData = [
    { day: 'Mon', load: 450 },
    { day: 'Tue', load: 620 },
    { day: 'Wed', load: 300 },
    { day: 'Thu', load: 780 },
    { day: 'Fri', load: 500 },
    { day: 'Sat', load: 200 },
    { day: 'Sun', load: 600 },
  ];

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-white">Command Center</h2>
          <p className="text-gray-400">Welcome back, <span className="text-gold">{user.name}</span>. Systems nominal.</p>
        </div>
        <div className="flex gap-4">
           {/* Streak Counter */}
           <div className="bg-gold/10 border border-gold/20 rounded-xl px-4 py-2 flex items-center gap-3">
              <div className="p-2 bg-gold text-obsidian rounded-full shadow-gold-glow animate-pulse">
                <Flame size={18} fill="currentColor" />
              </div>
              <div>
                <div className="text-xs text-gold uppercase font-bold tracking-wider">Streak</div>
                <div className="text-xl font-display font-bold text-white leading-none">{streak} Days</div>
              </div>
           </div>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          label="Daily Calorie Target" 
          value={`${consumedCals} / ${targets.calories}`} 
          subtext={`${Math.round(progress)}% Completed`}
          color={progress > 100 ? "text-crimson" : "text-gold"}
        />
        <MetricCard label="Water Intake" value="1,250 ml" subtext="Target: 2,500 ml" color="text-blue-400" />
        <MetricCard label="Recovery Score" value="85%" subtext="Optimal Range" color="text-success" />
        <MetricCard label="Training Load" value="780 AU" subtext="High Intensity" color="text-purple-400" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column 1 & 2: Charts & Badges */}
        <div className="lg:col-span-2 space-y-6">
           <Card title="Activity Load Trend">
             <div className="h-[250px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData}>
                    <XAxis dataKey="day" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} hide />
                    <Tooltip 
                      cursor={{fill: 'rgba(255,255,255,0.05)'}}
                      contentStyle={{ backgroundColor: '#18181B', borderColor: '#FFD34A', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="load" radius={[4, 4, 0, 0]}>
                      {activityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.load > 600 ? '#FFD34A' : '#2B2A2A'} />
                      ))}
                    </Bar>
                  </BarChart>
               </ResponsiveContainer>
             </div>
          </Card>
          
          {/* Gamification / Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <h3 className="md:col-span-2 font-display font-bold text-xl text-white">Trophy Cabinet</h3>
            {badges.map(badge => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>

        {/* Column 3: Quick Actions & Status */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-gold/20 to-midnight border border-gold/30 p-6 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-2">Nutrition Status</h3>
              <div className="text-3xl font-display font-bold text-gold mb-1">{remainingCals}</div>
              <p className="text-sm text-gray-400 mb-4">Calories Remaining</p>
              <Button onClick={() => navigate('/nutrition')} variant="primary" className="text-sm px-4 py-2 h-auto">
                Manage Logs <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
            {/* Background Ring Decoration */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full border-[8px] border-gold/10"></div>
          </div>

          <Card title="Quick Access">
             <div className="grid grid-cols-2 gap-3">
                <QuickBtn label="Log Workout" icon={Activity} onClick={() => navigate('/fitness')} />
                <QuickBtn label="Add Water" icon={Droplets} onClick={() => navigate('/hydration')} />
                <QuickBtn label="Sleep Data" icon={TrendingUp} onClick={() => navigate('/sleep')} />
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, subtext, color }: { label: string, value: string, subtext: string, color: string }) => (
  <Card className="p-5">
    <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{label}</div>
    <div className={`text-2xl font-display font-bold ${color} mb-1`}>{value}</div>
    <div className="text-xs text-gray-400">{subtext}</div>
  </Card>
);

const QuickBtn = ({ label, icon: Icon, onClick }: { label: string, icon: any, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 hover:bg-gold/10 hover:border-gold/30 border border-transparent transition-all group"
  >
    <Icon className="text-gray-400 group-hover:text-gold mb-2" size={24} />
    <span className="text-xs font-medium text-gray-300 group-hover:text-white">{label}</span>
  </button>
);