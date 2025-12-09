import React, { useEffect, useState } from 'react';
import { useNeuro } from '../../context/NeuroContext';
import { Wind } from 'lucide-react';

const InterventionModal: React.FC = () => {
  const { isInterventionNeeded, resolveIntervention } = useNeuro();
  const [breathStage, setBreathStage] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timeLeft, setTimeLeft] = useState(10); // 10 second intervention for MVP

  useEffect(() => {
    if (!isInterventionNeeded) return;

    // Timer logic
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          resolveIntervention();
          return 10; // reset
        }
        return prev - 1;
      });
    }, 1000);

    // Breathing Animation Logic
    const breathCycle = setInterval(() => {
      setBreathStage(prev => {
        if (prev === 'inhale') return 'hold';
        if (prev === 'hold') return 'exhale';
        return 'inhale';
      });
    }, 4000); // Simple 4-4-4 logic roughly

    return () => {
      clearInterval(timer);
      clearInterval(breathCycle);
    };
  }, [isInterventionNeeded, resolveIntervention]);

  if (!isInterventionNeeded) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm transition-opacity duration-500">
      <div className="flex flex-col items-center justify-center w-full max-w-lg p-8 text-center">
        
        <h2 className="text-3xl font-light text-blue-200 mb-8 tracking-widest uppercase">
          Neural Reset Required
        </h2>
        
        <p className="text-slate-400 mb-12">
          High cognitive load detected. Synchronize breathing to restore alpha waves.
        </p>

        {/* Breathing Circle */}
        <div className="relative flex items-center justify-center w-64 h-64 mb-12">
          <div 
            className={`absolute rounded-full border-4 border-blue-500/30 transition-all duration-[4000ms] ease-in-out
              ${breathStage === 'inhale' ? 'w-64 h-64 bg-blue-500/20' : ''}
              ${breathStage === 'hold' ? 'w-64 h-64 bg-blue-500/20' : ''}
              ${breathStage === 'exhale' ? 'w-24 h-24 bg-blue-500/0' : ''}
            `}
          ></div>
           <div 
            className={`absolute rounded-full bg-blue-400 shadow-[0_0_50px_rgba(59,130,246,0.5)] transition-all duration-[4000ms] ease-in-out
              ${breathStage === 'inhale' ? 'w-48 h-48 opacity-100' : ''}
              ${breathStage === 'hold' ? 'w-48 h-48 opacity-100' : ''}
              ${breathStage === 'exhale' ? 'w-12 h-12 opacity-50' : ''}
            `}
          ></div>
          <Wind className="absolute text-white/50 z-10" size={32} />
        </div>

        <div className="text-xl font-mono text-blue-300">
          {breathStage.toUpperCase()}
        </div>
        
        <div className="mt-8 text-slate-500 text-sm">
          Resuming in {timeLeft}s
        </div>

      </div>
    </div>
  );
};

export default InterventionModal;