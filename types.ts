export interface BrainState {
  timestamp: number;
  alpha: number; // Relaxation (8-12Hz)
  beta: number;  // Active thinking/Focus (12-30Hz)
  theta: number; // Drowsiness/Daydreaming (4-8Hz)
  focusScore: number; // Calculated metric (0-100)
  stressScore: number; // Calculated metric (0-100)
}

export type ComplexityLevel = 'low' | 'medium' | 'high';

export interface ContentBlock {
  id: string;
  type: 'text' | 'video' | 'quiz' | 'break';
  baseContent: string;
  variants: {
    low: string;    // Simple, larger text
    medium: string; // Standard
    high: string;   // Dense, technical
  };
}

export interface UserProfile {
  id: string;
  name: string;
  baselineFocus: number;
  learningStyle: 'visual' | 'textual';
}

export interface SimulationConfig {
  volatility: number; // How fast states change
  baseStress: number;
  baseFocus: number;
}