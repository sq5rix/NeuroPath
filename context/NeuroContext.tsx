import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { BrainState } from '../types';
import { eegSimulator } from '../services/EEGSimulator';

interface NeuroContextType {
  brainState: BrainState;
  history: BrainState[];
  isInterventionNeeded: boolean;
  simulationActive: boolean;
  toggleSimulation: () => void;
  forceHighStress: (active: boolean) => void;
  resolveIntervention: () => void;
}

const NeuroContext = createContext<NeuroContextType | undefined>(undefined);

export const NeuroProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [brainState, setBrainState] = useState<BrainState>({
    timestamp: Date.now(),
    alpha: 50,
    beta: 50,
    theta: 20,
    focusScore: 50,
    stressScore: 30
  });

  const [history, setHistory] = useState<BrainState[]>([]);
  const [simulationActive, setSimulationActive] = useState(true);
  const [isInterventionNeeded, setIsInterventionNeeded] = useState(false);
  const [forcingStress, setForcingStress] = useState(false);
  const [stressCounter, setStressCounter] = useState(0);

  useEffect(() => {
    let intervalId: any;

    if (simulationActive) {
      intervalId = setInterval(() => {
        // Generate new state
        const newState = eegSimulator.generateNextState(forcingStress);
        
        setBrainState(newState);
        
        // Update history (keep last 60 seconds)
        setHistory(prev => {
          const newHist = [...prev, newState];
          if (newHist.length > 60) newHist.shift();
          return newHist;
        });

        // Check for intervention trigger
        // Rule: Stress > 80 for 5 consecutive ticks (5 seconds)
        if (newState.stressScore > 80) {
          setStressCounter(prev => prev + 1);
        } else {
          setStressCounter(0);
        }

      }, 1000); // 1Hz update rate
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [simulationActive, forcingStress]);

  // React to stress counter
  useEffect(() => {
    if (stressCounter >= 5 && !isInterventionNeeded) {
      setIsInterventionNeeded(true);
      setSimulationActive(false); // Pause simulation/lesson during intervention
    }
  }, [stressCounter, isInterventionNeeded]);

  const toggleSimulation = () => setSimulationActive(!simulationActive);
  
  const forceHighStress = (active: boolean) => {
    setForcingStress(active);
    // Reset counter if turning off
    if (!active) setStressCounter(0);
  };

  const resolveIntervention = () => {
    setIsInterventionNeeded(false);
    setStressCounter(0);
    setSimulationActive(true);
    // Artificially calm the brain state in the simulator
    eegSimulator.generateNextState(); // flush one state
  };

  return (
    <NeuroContext.Provider 
      value={{ 
        brainState, 
        history, 
        isInterventionNeeded, 
        simulationActive, 
        toggleSimulation, 
        forceHighStress,
        resolveIntervention
      }}
    >
      {children}
    </NeuroContext.Provider>
  );
};

export const useNeuro = () => {
  const context = useContext(NeuroContext);
  if (context === undefined) {
    throw new Error('useNeuro must be used within a NeuroProvider');
  }
  return context;
};