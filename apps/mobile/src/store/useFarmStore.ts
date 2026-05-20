import { create } from 'zustand';
import { CropState } from '@funny-farm/shared';

export interface PlotView {
  id: string;
  index: number;
  unlocked: boolean;
  cropState: CropState;
  growsAt?: string;
}

interface FarmState {
  plots: PlotView[];
  level: number;
  coins: number;
  setFarm: (data: { plots: PlotView[]; level: number; coins: number }) => void;
}

export const useFarmStore = create<FarmState>((set) => ({
  plots: [],
  level: 1,
  coins: 0,
  setFarm: (data) => set(data),
}));
