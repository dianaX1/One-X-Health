import React, { useState } from 'react';
import { ArrowRight, HardDrive } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [profileName, setProfileName] = useState('');
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    try {
      if (isLogin) await login(profileName);
      else await register(profileName);
      navigate('/dashboard');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to create the local demo profile.');
    }
  };

  const useDemoProfile = async () => {
    setError('');
    await login('Demo User');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <Card className="w-full max-w-md border-gold/20 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-3xl text-white mb-2">
            ONE-X <span className="text-gold">Health</span>
          </h1>
          <p className="text-gray-400 text-sm">Local demo profile</p>
        </div>

        <div className="mb-6 rounded-xl border border-gold/15 bg-gold/5 p-4 text-sm text-gray-300 flex gap-3">
          <HardDrive className="text-gold shrink-0" size={20} />
          <p>This demo has no server-side authentication. The profile name and health logs stay in this browser's local storage.</p>
        </div>

        <div className="flex gap-2 p-1 bg-white/5 rounded-lg mb-6">
          <button type="button" onClick={() => setIsLogin(true)} className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isLogin ? 'bg-gold text-obsidian shadow-lg' : 'text-gray-400 hover:text-white'}`}>
            Open profile
          </button>
          <button type="button" onClick={() => setIsLogin(false)} className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isLogin ? 'bg-gold text-obsidian shadow-lg' : 'text-gray-400 hover:text-white'}`}>
            New profile
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Profile name"
            placeholder="e.g. Manu"
            type="text"
            autoComplete="off"
            maxLength={80}
            required
            value={profileName}
            onChange={(event) => setProfileName(event.target.value)}
          />

          {error && <div role="alert" className="text-crimson-light text-sm text-center">{error}</div>}

          <Button type="submit" fullWidth>
            {isLogin ? 'Open local profile' : 'Create local profile'} <ArrowRight size={18} className="ml-2" />
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/5 text-center">
          <Button type="button" variant="ghost" fullWidth onClick={useDemoProfile}>Continue with sample profile</Button>
        </div>
      </Card>
    </div>
  );
};
