import { ContentBlock, ComplexityLevel, BrainState } from '../types';

export const determineComplexity = (brainState: BrainState): ComplexityLevel => {
  const { focusScore, stressScore } = brainState;

  if (stressScore > 70) {
    // High stress requires simplification immediately
    return 'low';
  }

  if (focusScore > 75) {
    // High focus allows for density
    return 'high';
  }

  if (focusScore < 40) {
    // Low focus needs engagement/simplification
    return 'low';
  }

  return 'medium';
};

export const getAdaptedContent = (block: ContentBlock, complexity: ComplexityLevel): string => {
  return block.variants[complexity];
};

export const mockLessonContent: ContentBlock[] = [
  {
    id: 'intro-quantum',
    type: 'text',
    baseContent: 'Quantum Mechanics Intro',
    variants: {
      low: "Everything in the universe is made of tiny particles. These particles don't act like solid balls; they act like waves. Imagine a ripple in a pond—that's how matter behaves at the smallest scale.",
      medium: "Quantum mechanics describes nature at the smallest scales of energy levels of atoms and subatomic particles. Unlike classical physics, quantum physics implies that energy, momentum, and other quantities are restricted to discrete values (quantization).",
      high: "In the formalism of quantum mechanics, the state of a system at a given time is described by a complex wave function, also referred to as a state vector in a complex vector space. This abstract mathematical entity allows for the calculation of probabilities of outcomes of concrete experiments."
    }
  },
  {
    id: 'entanglement',
    type: 'text',
    baseContent: 'Quantum Entanglement',
    variants: {
      low: "Think of two magic dice. If you roll a 6 on one, the other instantly shows a 6, no matter how far apart they are. Einstein called this 'spooky action at a distance'.",
      medium: "Quantum entanglement is a physical phenomenon that occurs when a group of particles are generated, interacting, or share spatial proximity in a way such that the quantum state of each particle cannot be described independently.",
      high: "Measurements of physical properties such as position, momentum, spin, and polarization performed on entangled particles can be found to be perfectly correlated. This challenges the principle of local realism, famously critiqued in the EPR paradox."
    }
  }
];