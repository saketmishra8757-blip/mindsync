import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart2, Award } from 'lucide-react';

interface AnalyticsProps {
  history: Record<string, { studyTimeMinutes: number }>;
}

export default function Analytics({ history }: AnalyticsProps) {
  // Generate last 7 days data
  const data = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    
    return {
      name: dayName,
      hours: ((history[dateStr]?.studyTimeMinutes || 0) / 60).toFixed(1),
      fullDate: dateStr
    };
  });

  const bestDay = [...data].sort((a, b) => parseFloat(b.hours) - parseFloat(a.hours))[0];

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700 p-6 rounded-3xl shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-cyan-500" />
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Weekly Summary</h2>
        </div>
      </div>

      <div className="flex-1 min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#888' }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#888' }}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(6, 182, 212, 0.1)' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            />
            <Bar 
              dataKey="hours" 
              fill="#06b6d4" 
              radius={[4, 4, 0, 0]} 
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {parseFloat(bestDay.hours) > 0 && (
        <div className="mt-4 flex items-center gap-3 p-3 bg-cyan-50 dark:bg-cyan-500/10 rounded-xl border border-cyan-100 dark:border-cyan-500/20">
          <div className="bg-cyan-100 dark:bg-cyan-500/20 p-2 rounded-lg">
            <Award className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Best Day</p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {bestDay.name} ({bestDay.hours} hrs)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
