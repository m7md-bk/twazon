import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get today's study hours
    const todaySessions = await prisma.studySession.findMany({
      where: {
        userId: session.user.id,
        startTime: {
          gte: today,
          lt: tomorrow,
        },
      },
    });

    const todayStudyHours = todaySessions.reduce((sum, session) => sum + session.duration, 0) / 60;

    // Get today's tasks (assignments due today)
    const todayTasks = await prisma.assignment.count({
      where: {
        userId: session.user.id,
        dueDate: {
          gte: today,
          lt: tomorrow,
        },
        completed: false,
      },
    });

    // Get budget remaining
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    const budget = await prisma.budget.findFirst({
      where: {
        userId: session.user.id,
        month: currentMonth,
        year: currentYear,
      },
      include: {
        expenses: true,
      },
    });

    const totalSpent = budget?.expenses.reduce((sum, exp) => sum + exp.amount, 0) || 0;
    const budgetRemaining = (budget?.amount || 0) - totalSpent;

    // Get user streak
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { streak: true },
    });

    // Get weekly performance (study sessions in last 7 days)
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const weekSessions = await prisma.studySession.findMany({
      where: {
        userId: session.user.id,
        startTime: {
          gte: weekAgo,
        },
      },
    });

    const weeklyPerformance = weekSessions.length > 0 
      ? Math.round(weekSessions.reduce((sum, s) => sum + s.duration, 0) / 7 / 60) // average hours per day
      : 0;

    return NextResponse.json({
      todayStudyHours: Math.round(todayStudyHours * 10) / 10,
      todayTasks,
      budgetRemaining: Math.round(budgetRemaining * 100) / 100,
      streak: user?.streak || 0,
      weeklyPerformance,
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
