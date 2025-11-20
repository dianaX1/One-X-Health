import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ShieldCheck, UserPlus, ArrowRight } from 'lucide-react';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Credentials required.');
      return;
    }

    try {
      if (isLogin) {
        await login(email);
      } else {
        await register(email);
      }
      navigate('/dashboard');
    } catch (err) {
      setError('Authentication failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian p-4 relative overflow-hidden">
      {/* Background Ambient */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Card className="w-full max-w-md border-gold/20 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-3xl text-white mb-2">
            ONE-X <span className="text-gold">Identity</span>
          </h1>
          <p className="text-gray-400 text-sm">Secure Access Portal</p>
        </div>

        <div className="flex gap-2 p-1 bg-white/5 rounded-lg mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              isLogin ? 'bg-gold text-obsidian shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              !isLogin ? 'bg-gold text-obsidian shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            placeholder="Email Address" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            placeholder="Password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {error && <div className="text-crimson text-sm text-center">{error}</div>}

          <Button type="submit" fullWidth>
            {isLogin ? 'Access Mainframe' : 'Initialize ID'} <ArrowRight size={18} className="ml-2"/>
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/5 text-center">
           <p className="text-xs text-gray-500 mb-4">OR AUTHENTICATE VIA</p>
           <button 
             type="button"
             onClick={() => { login('demo@google.com'); navigate('/dashboard'); }}
             className="w-full flex items-center justify-center gap-3 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm font-medium text-white"
           >
             <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
             </svg>
             Continue with Google
           </button>
        </div>
      </Card>
    </div>
  );
};