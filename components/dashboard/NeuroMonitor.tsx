import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useNeuro } from '../../context/NeuroContext';
import { Activity, Zap, Brain } from 'lucide-react';

const NeuroMonitor: React.FC = () => {
  const { brainState, history, forceHighStress } = useNeuro();

  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-xl flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Activity className="text-blue-400" size={20} />
          Neuro Monitor
        </h2>
        <div className="flex gap-2">
             <button 
            onMouseDown={() => forceHighStress(true)}
            onMouseUp={() => forceHighStress(false)}
            onMouseLeave={() => forceHighStress(false)}
            className="text-xs px-2 py-1 bg-red-900/50 text-red-200 border border-red-800 rounded hover:bg-red-800 transition-colors select-none"
          >
            Hold for Stress
          </button>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            LIVE
          </span>
        </div>
      </div>

      {/* Metrics Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
          <div className="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <Brain size={14} /> Focus
          </div>
          <div className={`text-2xl font-bold font-mono ${brainState.focusScore > 60 ? 'text-emerald-400' : 'text-slate-200'}`}>
            {Math.round(brainState.focusScore)}
          </div>
        </div>
        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
          <div className="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <Zap size={14} /> Stress
          </div>
          <div className={`text-2xl font-bold font-mono ${brainState.stressScore > 70 ? 'text-red-400' : 'text-slate-200'}`}>
            {Math.round(brainState.stressScore)}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-grow w-full h-64 min-h-[200px]">
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <defs>
                <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="timestamp" hide />
              <YAxis domain={[0, 100]} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                labelStyle={{ display: 'none' }}
              />
              <ReferenceLine y={80} stroke="#ef4444" strokeDasharray="3 3" opacity={0.5} />
              <Area 
                type="monotone" 
                dataKey="focusScore" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorFocus)" 
                strokeWidth={2}
                isAnimationActive={false}
              />
              <Area 
                type="monotone" 
                dataKey="stressScore" 
                stroke="#ef4444" 
                fillOpacity={1} 
                fill="url(#colorStress)" 
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500 text-xs">
            Initializing sensors...
          </div>
        )}
      </div>
      
      <div className="mt-2 text-center text-xs text-slate-500 font-mono">
        EEG BANDWIDTH: 4-30Hz | SAMPLING: 256Hz
      </div>
    </div>
  );
};

export default NeuroMonitor;