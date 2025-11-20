import React from 'react';
import { Card } from '../components/ui/Card';
import { useLocation } from 'react-router-dom';

export const Placeholder: React.FC = () => {
  const location = useLocation();
  const moduleName = location.pathname.replace('/', '');

  return (
    <div className="flex items-center justify-center h-[70vh]">
      <Card className="max-w-md text-center p-10 border-dashed border-white/20">
        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
           <div className="w-8 h-8 rounded-full bg-gold animate-pulse"></div>
        </div>
        <h2 className="text-2xl font-display font-bold text-white capitalize mb-2">{moduleName} Module</h2>
        <p className="text-gray-400 mb-6">This subsystem is currently under development or offline for maintenance.</p>
        <div className="text-xs font-mono text-gold/70 p-2 bg-gold/5 rounded border border-gold/10 inline-block">
          ERR_MODULE_NOT_MOUNTED
        </div>
      </Card>
    </div>
  );
};
