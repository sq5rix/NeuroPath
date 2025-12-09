import { BrainState, SimulationConfig } from '../types';

class EEGSimulatorService {
  private currentState: BrainState;
  private config: SimulationConfig;

  constructor() {
    this.config = {
      volatility: 5,
      baseFocus: 50,
      baseStress: 30,
    };
    
    // Initial State
    this.currentState = {
      timestamp: Date.now(),
      alpha: 50,
      beta: 50,
      theta: 20,
      focusScore: 50,
      stressScore: 30,
    };
  }

  /**
   * Generates the next simulation step using a random walk algorithm
   * to ensure data looks organic and not purely random noise.
   */
  public generateNextState(forceStress = false): BrainState {
    const prev = this.currentState;
    const now = Date.now();

    // Random walk helper
    const walk = (val: number, volatility: number, min = 0, max = 100) => {
      let change = (Math.random() - 0.5) * volatility;
      let next = val + change;
      return Math.max(min, Math.min(max, next));
    };

    // Update raw waves
    // If we want to force stress (for demo purposes), we spike Beta and drop Alpha
    const stressMultiplier = forceStress ? 2 : 1;
    
    const newBeta = walk(prev.beta, this.config.volatility * stressMultiplier); 
    const newAlpha = walk(prev.alpha, this.config.volatility);
    const newTheta = walk(prev.theta, this.config.volatility);

    // Calculate derived metrics
    // Focus is generally high Beta, low Theta.
    // Stress is generally very high Beta, very low Alpha.

    // Simple heuristic formulas for MVP
    let rawFocus = (newBeta * 1.5) - (newTheta * 1.2);
    let rawStress = (newBeta * 1.2) - (newAlpha * 0.8);

    if (forceStress) {
      rawStress += 30;
      rawFocus -= 20;
    }

    // Normalize to 0-100
    const focusScore = Math.max(0, Math.min(100, rawFocus + 50)); // Offset to center
    const stressScore = Math.max(0, Math.min(100, rawStress + 30));

    this.currentState = {
      timestamp: now,
      alpha: newAlpha,
      beta: newBeta,
      theta: newTheta,
      focusScore,
      stressScore
    };

    return this.currentState;
  }

  public setVolatility(volatility: number) {
    this.config.volatility = volatility;
  }
}

export const eegSimulator = new EEGSimulatorService();