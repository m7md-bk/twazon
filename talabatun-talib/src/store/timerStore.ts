import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TimerState {
  isActive: boolean;
  mode: 'pomodoro' | 'deep-focus' | 'custom';
  timeRemaining: number; // in seconds
  workDuration: number; // in minutes
  breakDuration: number; // in minutes
  isBreak: boolean;
  sessionsCompleted: number;
  
  // Actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setMode: (mode: 'pomodoro' | 'deep-focus' | 'custom', workDuration?: number, breakDuration?: number) => void;
  tick: () => void;
  completeSession: () => void;
}

const MODE_DURATIONS = {
  pomodoro: { work: 25, break: 5 },
  'deep-focus': { work: 50, break: 10 },
  custom: { work: 25, break: 5 },
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      isActive: false,
      mode: 'pomodoro',
      timeRemaining: MODE_DURATIONS.pomodoro.work * 60,
      workDuration: MODE_DURATIONS.pomodoro.work,
      breakDuration: MODE_DURATIONS.pomodoro.break,
      isBreak: false,
      sessionsCompleted: 0,

      startTimer: () => set({ isActive: true }),
      
      pauseTimer: () => set({ isActive: false }),
      
      resetTimer: () => {
        const { workDuration } = get();
        set({ 
          isActive: false, 
          timeRemaining: workDuration * 60,
          isBreak: false 
        });
      },
      
      setMode: (mode, workDuration, breakDuration) => {
        const durations = workDuration && breakDuration 
          ? { work: workDuration, break: breakDuration }
          : MODE_DURATIONS[mode];
        
        set({ 
          mode, 
          workDuration: durations.work,
          breakDuration: durations.break,
          timeRemaining: durations.work * 60,
          isBreak: false,
          isActive: false 
        });
      },
      
      tick: () => {
        const { timeRemaining, isActive, isBreak, breakDuration, workDuration } = get();
        
        if (!isActive || timeRemaining <= 0) return;
        
        if (timeRemaining === 1) {
          // Session completed
          const newIsBreak = !isBreak;
          const newTimeRemaining = newIsBreak ? breakDuration * 60 : workDuration * 60;
          
          set({ 
            isBreak: newIsBreak,
            timeRemaining: newTimeRemaining,
            sessionsCompleted: isBreak ? get().sessionsCompleted : get().sessionsCompleted + 1
          });
        } else {
          set({ timeRemaining: timeRemaining - 1 });
        }
      },
      
      completeSession: () => {
        const { sessionsCompleted } = get();
        set({ sessionsCompleted: sessionsCompleted + 1 });
      },
    }),
    {
      name: 'timer-storage',
      partialize: (state) => ({ 
        sessionsCompleted: state.sessionsCompleted,
        workDuration: state.workDuration,
        breakDuration: state.breakDuration,
      }),
    }
  )
);
