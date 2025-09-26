'use client';

import { create } from 'zustand';
import type { RiskBand } from '@prisma/client';

type RiskBandValue = RiskBand | 'Unassigned';

export interface UserState {
  id: string;
  name: string;
  riskBand: RiskBandValue;
  monthlySip: number;
  fireProgress: number;
  onboardingComplete: boolean;
  setUser: (data: Partial<UserState>) => void;
}

export const useUserStore = create<UserState>((set) => ({
  id: 'demo',
  name: 'Demo Investor',
  riskBand: 'Balanced',
  monthlySip: 15000,
  fireProgress: 48,
  onboardingComplete: true,
  setUser: (data) => set((state) => ({ ...state, ...data }))
}));
