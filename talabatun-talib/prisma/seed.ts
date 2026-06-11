import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Hash password for demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@talabatun.com' },
    update: {},
    create: {
      email: 'demo@talabatun.com',
      name: 'طالب تجريبي',
      password: hashedPassword,
      xp: 150,
      level: 2,
      streak: 5,
      lastStudyDate: new Date(),
      subjects: {
        create: [
          { name: 'الرياضيات', color: '#3B82F6' },
          { name: 'الفيزياء', color: '#10B981' },
          { name: 'اللغة الإنجليزية', color: '#F59E0B' },
          { name: 'التاريخ', color: '#EF4444' },
        ],
      },
      budgets: {
        create: {
          amount: 1000,
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear(),
          expenses: {
            create: [
              { amount: 50, category: 'FOOD', description: 'غداء' },
              { amount: 30, category: 'TRANSPORTATION', description: 'باص' },
              { amount: 100, category: 'STUDY_MATERIALS', description: 'كتب' },
              { amount: 40, category: 'ENTERTAINMENT', description: 'سينما' },
            ],
          },
        },
      },
      achievements: {
        create: [
          {
            title: 'بداية الرحلة',
            description: 'أنشأت حسابك الأول',
            icon: '🎉',
          },
          {
            title: 'محب للتعلم',
            description: 'أكملت 5 جلسات دراسة',
            icon: '📚',
          },
        ],
      },
    },
    include: {
      subjects: true,
      budgets: { include: { expenses: true } },
      achievements: true,
    },
  });

  console.log(`✅ Created demo user: ${demoUser.email}`);

  // Create study sessions for demo user
  const now = new Date();
  await prisma.studySession.createMany({
    data: [
      {
        userId: demoUser.id,
        subjectId: demoUser.subjects[0].id,
        startTime: new Date(now.getTime() - 86400000 * 2),
        endTime: new Date(now.getTime() - 86400000 * 2 + 25 * 60000),
        duration: 25,
        completed: true,
        type: 'pomodoro',
      },
      {
        userId: demoUser.id,
        subjectId: demoUser.subjects[1].id,
        startTime: new Date(now.getTime() - 86400000),
        endTime: new Date(now.getTime() - 86400000 + 50 * 60000),
        duration: 50,
        completed: true,
        type: 'deep-focus',
      },
    ],
  });

  console.log('✅ Created study sessions');

  // Create assignments
  await prisma.assignment.createMany({
    data: [
      {
        userId: demoUser.id,
        subjectId: demoUser.subjects[0].id,
        title: 'حل تمارين الجبر',
        description: 'الصفحات 50-55',
        dueDate: new Date(now.getTime() + 86400000 * 3),
        completed: false,
      },
      {
        userId: demoUser.id,
        subjectId: demoUser.subjects[1].id,
        title: 'تقرير الفيزياء',
        description: 'عن الحركة الدائرية',
        dueDate: new Date(now.getTime() + 86400000 * 7),
        completed: false,
      },
    ],
  });

  console.log('✅ Created assignments');

  // Create exams
  await prisma.exam.createMany({
    data: [
      {
        userId: demoUser.id,
        subjectId: demoUser.subjects[0].id,
        title: 'امتحان الرياضيات النصفي',
        date: new Date(now.getTime() + 86400000 * 14),
        location: 'القاعة A',
      },
      {
        userId: demoUser.id,
        subjectId: demoUser.subjects[2].id,
        title: 'اختبار اللغة الإنجليزية',
        date: new Date(now.getTime() + 86400000 * 21),
        location: 'القاعة B',
      },
    ],
  });

  console.log('✅ Created exams');

  // Create user settings
  await prisma.userSettings.create({
    data: {
      userId: demoUser.id,
      theme: 'light',
      language: 'ar',
      notifications: true,
    },
  });

  console.log('✅ Created user settings');

  // Create notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: demoUser.id,
        title: 'مرحباً بك في توازن الطالب!',
        message: 'ابدأ رحلتك التعليمية اليوم',
        type: 'info',
        read: false,
      },
    ],
  });

  console.log('✅ Created notifications');

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
