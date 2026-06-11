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

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    const where: any = { userId: session.user.id };

    if (startDate && endDate) {
      where.startTime = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    const sessions = await prisma.studySession.findMany({
      where,
      include: {
        subject: true,
      },
      orderBy: { startTime: 'desc' },
    });

    return NextResponse.json(sessions);
  } catch (error) {
    console.error('Error fetching study sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch study sessions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { subjectId, startTime, endTime, duration, type = 'pomodoro' } = body;

    const studySession = await prisma.studySession.create({
      data: {
        userId: session.user.id,
        subjectId,
        startTime: new Date(startTime),
        endTime: endTime ? new Date(endTime) : null,
        duration: duration || 0,
        type,
      },
      include: {
        subject: true,
      },
    });

    // Update user streak and XP
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (user) {
      let newStreak = user.streak;
      const lastStudyDate = user.lastStudyDate ? new Date(user.lastStudyDate) : null;
      
      if (!lastStudyDate || lastStudyDate < today) {
        newStreak += 1;
      }

      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          streak: newStreak,
          lastStudyDate: new Date(),
          xp: user.xp + 10, // 10 XP per study session
        },
      });
    }

    return NextResponse.json(studySession, { status: 201 });
  } catch (error) {
    console.error('Error creating study session:', error);
    return NextResponse.json(
      { error: 'Failed to create study session' },
      { status: 500 }
    );
  }
}
