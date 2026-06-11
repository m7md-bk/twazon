import { Prisma } from '@prisma/client';

export type UserWithRelations = Prisma.UserGetPayload<{
  include: {
    subjects: true;
    studySessions: true;
    assignments: true;
    exams: true;
    budgets: { include: { expenses: true } };
    achievements: true;
    notifications: true;
    userSettings: true;
  };
}>;

export type SubjectWithRelations = Prisma.SubjectGetPayload<{
  include: {
    assignments: true;
    exams: true;
    studyLogs: true;
  };
}>;

export type BudgetWithExpenses = Prisma.BudgetGetPayload<{
  include: {
    expenses: true;
  };
}>;

export interface StudyStats {
  totalHours: number;
  sessionsCount: number;
  averageDuration: number;
  bySubject: { name: string; hours: number }[];
  weeklyData: { date: string; hours: number }[];
}

export interface ExpenseStats {
  totalSpent: number;
  remaining: number;
  byCategory: { category: string; amount: number }[];
}

export interface DashboardData {
  todayStudyHours: number;
  todayTasks: number;
  budgetRemaining: number;
  streak: number;
  weeklyPerformance: number;
}
