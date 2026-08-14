import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { StatRing } from '../components/StatRing';
import { useApp } from '../context/AppContext';
import type { ActivityLevel, Gender, Goal, UserProfile } from '../types';

const isPositiveFinite = (value: number) => Number.isFinite(value) && value > 0;
const toNonNegativeNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
};

export const Nutrition: React.FC = () => {
  const { user, targets, log, updateUser, addMeal, deleteMeal } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editUser, setEditUser] = useState<UserProfile>(user);
  const [profileError, setProfileError] = useState('');
  const [mealError, setMealError] = useState('');
  const [mealForm, setMealForm] = useState({ name: '', calories: '', protein: '', carbs: '', fats: '' });

  useEffect(() => {
    if (!isEditing) setEditUser(user);
  }, [user, isEditing]);

  const handleSaveProfile = () => {
    if (!Number.isInteger(editUser.age) || editUser.age <= 0 || !isPositiveFinite(editUser.height) || !isPositiveFinite(editUser.weight)) {
      setProfileError('Age, height, and weight must be valid positive numbers.');
      return;
    }
    setProfileError('');
    updateUser(editUser);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditUser(user);
    setProfileError('');
    setIsEditing(false);
  };

  const handleAddMeal = (event: React.FormEvent) => {
    event.preventDefault();
    const name = mealForm.name.trim();
    const calories = toNonNegativeNumber(mealForm.calories);
    const protein = toNonNegativeNumber(mealForm.protein || '0');
    const carbs = toNonNegativeNumber(mealForm.carbs || '0');
    const fats = toNonNegativeNumber(mealForm.fats || '0');

    if (!name || calories === null || protein === null || carbs === null || fats === null) {
      setMealError('Enter a food name and non-negative numeric values.');
      return;
    }

    setMealError('');
    addMeal({ name, calories, protein, carbs, fats });
    setMealForm({ name: '', calories: '', protein: '', carbs: '', fats: '' });
  };

  const todayStats = log.reduce(
    (total, meal) => ({
      calories: total.calories + meal.calories,
      protein: total.protein + meal.protein,
      carbs: total.carbs + meal.carbs,
      fats: total.fats + meal.fats,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 },
  );

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <div>
        <h2 className="text-3xl font-display font-bold text-white">Nutrition Engine</h2>
        <p className="text-gray-400">Track food locally and compare it with an estimated daily target.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <Card title="Profile" action={!isEditing ? <button type="button" onClick={() => setIsEditing(true)} className="text-xs text-gold uppercase font-bold hover:underline">Edit</button> : null}>
            {isEditing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Age" type="number" min="1" step="1" value={editUser.age} onChange={(event) => setEditUser({ ...editUser, age: Number(event.target.value) })} />
                  <Input label="Sex" as="select" value={editUser.gender} onChange={(event) => setEditUser({ ...editUser, gender: event.target.value as Gender })} options={[{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }]} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Height (cm)" type="number" min="1" step="0.1" value={editUser.height} onChange={(event) => setEditUser({ ...editUser, height: Number(event.target.value) })} />
                  <Input label="Weight (kg)" type="number" min="1" step="0.1" value={editUser.weight} onChange={(event) => setEditUser({ ...editUser, weight: Number(event.target.value) })} />
                </div>
                <Input label="Activity" as="select" value={editUser.activityLevel} onChange={(event) => setEditUser({ ...editUser, activityLevel: event.target.value as ActivityLevel })} options={[{ label: 'Sedentary', value: 'sedentary' }, { label: 'Lightly Active', value: 'light' }, { label: 'Moderately Active', value: 'moderate' }, { label: 'Very Active', value: 'active' }, { label: 'Highly Active', value: 'very_active' }]} />
                <Input label="Goal" as="select" value={editUser.goal} onChange={(event) => setEditUser({ ...editUser, goal: event.target.value as Goal })} options={[{ label: 'Lose weight', value: 'lose' }, { label: 'Maintain', value: 'maintain' }, { label: 'Gain weight', value: 'gain' }]} />
                {profileError && <p role="alert" className="text-sm text-crimson-light">{profileError}</p>}
                <div className="flex gap-2 pt-2">
                  <Button onClick={handleSaveProfile} fullWidth>Save profile</Button>
                  <Button variant="ghost" onClick={cancelEdit}>Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="text-sm space-y-3">
                <div className="flex justify-between border-b border-white/5 pb-2"><span>Biometrics</span><span className="text-white">{user.age}y / {user.height}cm / {user.weight}kg</span></div>
                <div className="flex justify-between border-b border-white/5 pb-2"><span>Activity</span><span className="text-white capitalize">{user.activityLevel.replace('_', ' ')}</span></div>
                <div className="flex justify-between"><span>Goal</span><span className="text-gold font-bold capitalize">{user.goal}</span></div>
              </div>
            )}
          </Card>

          <Card title="Add food">
            <form onSubmit={handleAddMeal} className="space-y-3">
              <Input label="Food name" placeholder="e.g. Rice and chicken" value={mealForm.name} onChange={(event) => setMealForm({ ...mealForm, name: event.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Calories" placeholder="kcal" type="number" min="0" step="1" value={mealForm.calories} onChange={(event) => setMealForm({ ...mealForm, calories: event.target.value })} />
                <Input label="Protein" placeholder="g" type="number" min="0" step="0.1" value={mealForm.protein} onChange={(event) => setMealForm({ ...mealForm, protein: event.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input label="Carbs" placeholder="g" type="number" min="0" step="0.1" value={mealForm.carbs} onChange={(event) => setMealForm({ ...mealForm, carbs: event.target.value })} />
                <Input label="Fat" placeholder="g" type="number" min="0" step="0.1" value={mealForm.fats} onChange={(event) => setMealForm({ ...mealForm, fats: event.target.value })} />
              </div>
              {mealError && <p role="alert" className="text-sm text-crimson-light">{mealError}</p>}
              <Button type="submit" fullWidth className="mt-2" variant="secondary"><Plus size={18} className="mr-2" />Log entry</Button>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
              <StatRing value={todayStats.calories} total={targets.calories} color="#FFD34A" label="Calories" size={140} />
              <StatRing value={todayStats.protein} total={targets.macros.protein} color="#4ADE80" label="Protein" unit="g" size={100} />
              <StatRing value={todayStats.carbs} total={targets.macros.carbs} color="#60A5FA" label="Carbs" unit="g" size={100} />
              <StatRing value={todayStats.fats} total={targets.macros.fats} color="#F472B6" label="Fats" unit="g" size={100} />
            </div>
          </Card>

          <Card title="Today's log">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-500 uppercase text-xs tracking-wider">
                    <th className="pb-3 pl-2">Time</th><th className="pb-3">Food</th><th className="pb-3 text-right">Kcal</th><th className="pb-3 text-right hidden md:table-cell">P</th><th className="pb-3 text-right hidden md:table-cell">C</th><th className="pb-3 text-right hidden md:table-cell">F</th><th className="pb-3 text-right"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {log.map((entry) => (
                    <tr key={entry.id} className="group hover:bg-white/5 transition-colors">
                      <td className="py-3 pl-2 text-gray-500">{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td className="py-3 font-medium text-white">{entry.name}</td>
                      <td className="py-3 text-right text-gold">{entry.calories}</td>
                      <td className="py-3 text-right text-gray-400 hidden md:table-cell">{entry.protein}g</td>
                      <td className="py-3 text-right text-gray-400 hidden md:table-cell">{entry.carbs}g</td>
                      <td className="py-3 text-right text-gray-400 hidden md:table-cell">{entry.fats}g</td>
                      <td className="py-3 text-right"><button type="button" aria-label={`Delete ${entry.name}`} onClick={() => deleteMeal(entry.id)} className="text-gray-600 hover:text-crimson transition-colors p-1"><Trash2 size={16} /></button></td>
                    </tr>
                  ))}
                  {log.length === 0 && <tr><td colSpan={7} className="py-8 text-center text-gray-600 italic">No food logged today.</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      <p className="text-xs text-gray-500">Targets are estimates for demonstration only and are not medical or dietary advice.</p>
    </div>
  );
};
