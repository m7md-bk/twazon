import { create } from 'zustand';

interface UserState {
  user: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
    xp: number;
    level: number;
    streak: number;
  } | null;
  isAuthenticated: boolean;
  
  setUser: (user: UserState['user']) => void;
  clearUser: () => void;
  updateXP: (amount: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  setUser: (user) => set({ user, isAuthenticated: true }),
  clearUser: () => set({ user: null, isAuthenticated: false }),
  updateXP: (amount) => set((state) => {
    if (!state.user) return {};
    
    const newXp = state.user.xp + amount;
    const newLevel = Math.floor(newXp / 100) + 1;
    
    return {
      user: {
        ...state.user,
        xp: newXp,
        level: newLevel,
      },
    };
  }),
}));
