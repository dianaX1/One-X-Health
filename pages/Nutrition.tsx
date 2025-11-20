import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { StatRing } from '../components/StatRing';
import { UserProfile, ActivityLevel, Goal, Gender } from '../types';
import { Plus, Trash2 } from 'lucide-react';

export const Nutrition: React.FC = () => {
  const { user, targets, log, updateUser, addMeal, deleteMeal, calculateTargets } = useApp();
  
  // Local state for Profile Editing
  const [isEditing, setIsEditing] = useState(false);
  const [editUser, setEditUser] = useState<UserProfile>(user);

  // Local state for Add Meal
  const [mealForm, setMealForm] = useState({ name: '', calories: '', protein: '', carbs: '', fats: '' });

  // Handlers
  const handleSaveProfile = () => {
    updateUser(editUser);
    setIsEditing(false);
  };

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealForm.name || !mealForm.calories) return;
    
    addMeal({
      name: mealForm.name,
      calories: Number(mealForm.calories),
      protein: Number(mealForm.protein) || 0,
      carbs: Number(mealForm.carbs) || 0,
      fats: Number(mealForm.fats) || 0
    });
    setMealForm({ name: '', calories: '', protein: '', carbs: '', fats: '' });
  };

  // Calculations for "Today"
  const todayStats = log.reduce((acc, curr) => ({
    calories: acc.calories + curr.calories,
    protein: acc.protein + curr.protein,
    carbs: acc.carbs + curr.carbs,
    fats: acc.fats + curr.fats,
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });

  if (!targets) return <div>Loading...</div>;

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-white">Nutrition Engine</h2>
          <p className="text-gray-400">Fuel your body with precision.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Profile & Calculator */}
        <div className="space-y-6">
          <Card title="Pilot Profile" action={
            !isEditing ? <button onClick={() => setIsEditing(true)} className="text-xs text-gold uppercase font-bold hover:underline">Edit</button> : null
          }>
            {isEditing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Age" type="number" value={editUser.age} onChange={e => setEditUser({...editUser, age: Number(e.target.value)})} />
                  <Input label="Sex" as="select" value={editUser.gender} onChange={e => setEditUser({...editUser, gender: e.target.value as Gender})} options={[{label:'Male', value:'male'}, {label:'Female', value:'female'}]} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <Input label="Height (cm)" type="number" value={editUser.height} onChange={e => setEditUser({...editUser, height: Number(e.target.value)})} />
                   <Input label="Weight (kg)" type="number" value={editUser.weight} onChange={e => setEditUser({...editUser, weight: Number(e.target.value)})} />
                </div>
                <Input label="Activity" as="select" value={editUser.activityLevel} onChange={e => setEditUser({...editUser, activityLevel: e.target.value as ActivityLevel})} 
                  options={[
                    {label:'Sedentary', value:'sedentary'}, 
                    {label:'Lightly Active', value:'light'},
                    {label:'Moderately Active', value:'moderate'},
                    {label:'Very Active', value:'active'},
                    {label:'Super Active', value:'very_active'}
                  ]} 
                />
                <Input label="Goal" as="select" value={editUser.goal} onChange={e => setEditUser({...editUser, goal: e.target.value as Goal})} 
                  options={[
                    {label:'Lose Fat', value:'lose'}, 
                    {label:'Maintain', value:'maintain'},
                    {label:'Gain Muscle', value:'gain'}
                  ]} 
                />
                <div className="flex gap-2 pt-2">
                   <Button onClick={handleSaveProfile} fullWidth>Recalculate</Button>
                   <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="text-sm space-y-3">
                <div className="flex justify-between border-b border-white/5 pb-2"><span>Biometrics</span> <span className="text-white">{user.age}y / {user.height}cm / {user.weight}kg</span></div>
                <div className="flex justify-between border-b border-white/5 pb-2"><span>Activity</span> <span className="text-white capitalize">{user.activityLevel.replace('_', ' ')}</span></div>
                <div className="flex justify-between"><span>Goal</span> <span className="text-gold font-bold capitalize">{user.goal}</span></div>
              </div>
            )}
          </Card>

          <Card title="Quick Add Fuel">
            <form onSubmit={handleAddMeal} className="space-y-3">
              <Input placeholder="Food Item Name" value={mealForm.name} onChange={e => setMealForm({...mealForm, name: e.target.value})} />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Kcal" type="number" value={mealForm.calories} onChange={e => setMealForm({...mealForm, calories: e.target.value})} />
                <Input placeholder="Prot (g)" type="number" value={mealForm.protein} onChange={e => setMealForm({...mealForm, protein: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Carb (g)" type="number" value={mealForm.carbs} onChange={e => setMealForm({...mealForm, carbs: e.target.value})} />
                <Input placeholder="Fat (g)" type="number" value={mealForm.fats} onChange={e => setMealForm({...mealForm, fats: e.target.value})} />
              </div>
              <Button type="submit" fullWidth className="mt-2" variant="secondary">
                <Plus size={18} className="mr-2" /> Log Entry
              </Button>
            </form>
          </Card>
        </div>

        {/* Middle & Right: Stats & Logs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Targets Viz */}
          <Card>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
              <StatRing 
                value={todayStats.calories} 
                total={targets.calories} 
                color="#FFD34A" 
                label="Calories" 
                size={140}
              />
              <StatRing value={todayStats.protein} total={targets.macros.protein} color="#4ADE80" label="Protein" unit="g" size={100} />
              <StatRing value={todayStats.carbs} total={targets.macros.carbs} color="#60A5FA" label="Carbs" unit="g" size={100} />
              <StatRing value={todayStats.fats} total={targets.macros.fats} color="#F472B6" label="Fats" unit="g" size={100} />
            </div>
          </Card>

          <Card title="Today's Log">
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-500 uppercase text-xs tracking-wider">
                      <th className="pb-3 pl-2">Time</th>
                      <th className="pb-3">Food</th>
                      <th className="pb-3 text-right">Kcal</th>
                      <th className="pb-3 text-right hidden md:table-cell">P</th>
                      <th className="pb-3 text-right hidden md:table-cell">C</th>
                      <th className="pb-3 text-right hidden md:table-cell">F</th>
                      <th className="pb-3 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {log.map((entry) => (
                      <tr key={entry.id} className="group hover:bg-white/5 transition-colors">
                        <td className="py-3 pl-2 text-gray-500">{new Date(entry.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                        <td className="py-3 font-medium text-white">{entry.name}</td>
                        <td className="py-3 text-right text-gold">{entry.calories}</td>
                        <td className="py-3 text-right text-gray-400 hidden md:table-cell">{entry.protein}g</td>
                        <td className="py-3 text-right text-gray-400 hidden md:table-cell">{entry.carbs}g</td>
                        <td className="py-3 text-right text-gray-400 hidden md:table-cell">{entry.fats}g</td>
                        <td className="py-3 text-right">
                          <button onClick={() => deleteMeal(entry.id)} className="text-gray-600 hover:text-crimson transition-colors p-1">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {log.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-gray-600 italic">No fuel logs detected for this cycle.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
