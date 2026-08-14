import React from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

interface StatRingProps {
  value: number;
  total: number;
  color: string;
  label: string;
  unit?: string;
  size?: number;
}

export const StatRing: React.FC<StatRingProps> = ({ value, total, color, label, unit = '', size = 120 }) => {
  const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0;
  const safeTotal = Number.isFinite(total) ? Math.max(0, total) : 0;
  const percentage = safeTotal > 0 ? Math.min(100, (safeValue / safeTotal) * 100) : 0;
  const data = [
    { name: 'Value', value: safeTotal > 0 ? Math.min(safeValue, safeTotal) : 0 },
    { name: 'Remaining', value: safeTotal > 0 ? Math.max(0, safeTotal - safeValue) : 1 },
  ];

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div style={{ width: size, height: size }} className="relative" aria-label={`${label}: ${safeValue} of ${safeTotal}${unit}`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={size / 2 - 8} outerRadius={size / 2} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
              <Cell key="completed" fill={color} />
              <Cell key="remaining" fill="#2B2A2A" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-bold text-white text-lg">{Math.round(percentage)}%</span>
        </div>
      </div>
      <div className="mt-2 text-center">
        <div className="text-xs text-gray-400 uppercase tracking-widest">{label}</div>
        <div className="text-sm font-medium text-white">
          {safeValue} <span className="text-gray-500">/ {safeTotal}{unit}</span>
        </div>
      </div>
    </div>
  );
};
