import { create } from 'zustand';

export type ExperienceState = 'INTRO' | 'JOURNEY' | 'FINALE';

interface AppState {
  experienceState: ExperienceState;
  currentScene: number;
  candlesBlown: boolean;
  rsvpConfirmed: boolean;
  score: number;
  bestScore: number;

  setExperienceState: (state: ExperienceState) => void;
  setCurrentScene: (scene: number) => void;
  setCandlesBlown: (blown: boolean) => void;
  setRsvpConfirmed: (confirmed: boolean) => void;
  setScore: (score: number) => void;
  setBestScore: (best: number) => void;
}

export const useStore = create<AppState>((set) => ({
  experienceState: 'JOURNEY',
  currentScene: 0,
  candlesBlown: false,
  rsvpConfirmed: false,
  score: 0,
  bestScore: 0,

  setExperienceState: (state) => set({ experienceState: state }),
  setCurrentScene: (scene) => set({ currentScene: scene }),
  setCandlesBlown: (blown) => set({ candlesBlown: blown }),
  setRsvpConfirmed: (confirmed) => set({ rsvpConfirmed: confirmed }),
  setScore: (score) => set({ score }),
  setBestScore: (best) => set({ bestScore: best }),
}));
