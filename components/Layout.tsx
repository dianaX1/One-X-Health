import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, Droplets, Moon, User, Settings, LayoutDashboard, Utensils, LogOut } from 'lucide-react';

const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
          isActive 
            ? 'bg-gold/10 text-gold border border-gold/20 shadow-[0_0_15px_-5px_rgba(255,211,74,0.2)]' 
            : 'text-gray-400 hover:bg-white/5 hover:text-white'
        }`
      }
    >
      <Icon size={20} className="group-hover:scale-110 transition-transform" />
      <span className="font-medium">{label}</span>
    </NavLink>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const isLanding = location.pathname === '/';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isLanding) {
    return <div className="min-h-screen bg-obsidian">{children}</div>;
  }

  return (
    <div className="flex h-screen bg-obsidian text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-midnight/50 border-r border-white/5 backdrop-blur-md flex flex-col hidden md:flex z-20">
        <div className="p-8">
          <h1 className="font-display font-bold text-2xl tracking-tight text-white">
            ONE-X <span className="text-gold">Health</span>
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <NavItem to="/dashboard" icon={LayoutDashboard} label="Cockpit" />
          <NavItem to="/nutrition" icon={Utensils} label="Nutrition" />
          <NavItem to="/fitness" icon={Activity} label="Fitness" />
          <NavItem to="/sleep" icon={Moon} label="Recovery" />
          <NavItem to="/hydration" icon={Droplets} label="Hydration" />
          <NavItem to="/body" icon={User} label="Body Stats" />
        </nav>

        <div className="p-4 border-t border-white/5">
          {currentUser && (
             <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-white/5 rounded-xl">
                <img src={currentUser.photoUrl} alt="User" className="w-8 h-8 rounded-full bg-gold/20" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white truncate">{currentUser.name}</div>
                  <div className="text-[10px] text-gray-400 truncate">{currentUser.email}</div>
                </div>
             </div>
          )}
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-crimson/10 hover:text-crimson transition-colors"
          >
             <LogOut size={20} />
             <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-midnight/80 backdrop-blur-md z-50 border-b border-white/5 p-4 flex justify-between items-center">
          <span className="font-display font-bold text-xl text-white">ONE-X</span>
          <div className="flex gap-2 items-center">
             {currentUser && <img src={currentUser.photoUrl} className="w-6 h-6 rounded-full mr-2" />}
            <NavLink to="/dashboard" className="p-2 text-gold"><LayoutDashboard size={20}/></NavLink>
            <NavLink to="/nutrition" className="p-2 text-gray-400"><Utensils size={20}/></NavLink>
          </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Background decor */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="p-4 md:p-8 max-w-7xl mx-auto mt-16 md:mt-0">
          {children}
        </div>
      </main>
    </div>
  );
};