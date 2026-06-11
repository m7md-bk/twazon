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
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Total study hours
    const allSessions = await prisma.studySession.findMany({
      where: {
        userId: session.user.id,
      },
    });

    const totalHours = allSessions.reduce((sum, s) => sum + s.duration, 0) / 60;

    // Study by subject (last 30 days)
    const recentSessions = await prisma.studySession.findMany({
      where: {
        userId: session.user.id,
        startTime: {
          gte: thirtyDaysAgo,
        },
      },
      include: {
        subject: true,
      },
    });

    const bySubjectMap = new Map<string, number>();
    recentSessions.forEach(session => {
      const subjectName = session.subject?.name || 'غير محدد';
      bySubjectMap.set(subjectName, (bySubjectMap.get(subjectName) || 0) + session.duration);
    });

    const bySubject = Array.from(bySubjectMap.entries()).map(([name, minutes]) => ({
      name,
      hours: Math.round(minutes / 60 * 10) / 10,
    }));

    // Weekly data (last 7 days)
    const weeklyData: { date: string; hours: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayEnd.getDate() + 1);

      const daySessions = await prisma.studySession.findMany({
        where: {
          userId: session.user.id,
          startTime: {
            gte: dayStart,
            lt: dayEnd,
          },
        },
      });

      const dayHours = daySessions.reduce((sum, s) => sum + s.duration, 0) / 60;
      weeklyData.push({
        date: date.toLocaleDateString('ar-SA', { weekday: 'short' }),
        hours: Math.round(dayHours * 10) / 10,
      });
    }

    // Sessions count and average duration
    const sessionsCount = allSessions.length;
    const averageDuration = sessionsCount > 0
      ? Math.round(allSessions.reduce((sum, s) => sum + s.duration, 0) / sessionsCount)
      : 0;

    return NextResponse.json({
      totalHours: Math.round(totalHours * 10) / 10,
      sessionsCount,
      averageDuration,
      bySubject,
      weeklyData,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
