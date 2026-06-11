# 🎓 توازن الطالب | Talabatun Talib

منصة إلكترونية متكاملة تساعد طلاب المدارس والجامعات على تحسين أدائهم الأكاديمي من خلال إدارة الوقت بطرق علمية وإدارة المصاريف الشخصية بذكاء.

## ✨ المميزات الرئيسية

### 📚 إدارة الدراسة
- مخطط دراسة ذكي مع جدول أسبوعي
- مؤقت بومودورو (25 دقيقة دراسة + 5 دقائق راحة)
- وضع التركيز العميق (50 دقيقة + 10 دقائق راحة)
- تتبع المواد الدراسية والواجبات والاختبارات

### 💰 إدارة الميزانية
- تحديد ميزانية شهرية
- تسجيل المصاريف اليومية حسب الفئات
- تنبيهات عند الاقتراب من تجاوز الميزانية
- رسوم بيانية لتوزيع الإنفاق

### 📊 التحليلات والإحصائيات
- إجمالي ساعات الدراسة
- أكثر المواد دراسة
- معدل الالتزام الأسبوعي والشهري
- تطور الأداء عبر الزمن

### 🏆 نظام التحفيز
- نقاط خبرة (XP) ومستويات
- شارات للإنجازات
- سجل الاستمرارية اليومية (Streak)
- تحديات أسبوعية

### 🤖 المساعد الذكي
- اقتراح أفضل أوقات الدراسة
- تنبيهات عند انخفاض معدل الدراسة
- نصائح لتحقيق التوازن

## 🛠 التقنيات المستخدمة

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Authentication**: NextAuth (Email + Google)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Deployment**: Vercel-ready

## 📦 التثبيت والتشغيل المحلي

### المتطلبات المسبقة
- Node.js 18+ 
- npm أو pnpm
- PostgreSQL database

### خطوات التثبيت

1. **استنساخ المشروع**
```bash
cd talabatun-talib
```

2. **تثبيت الاعتماديات**
```bash
npm install
```

3. **إعداد متغيرات البيئة**
```bash
cp .env.example .env
```

ثم قم بتعديل ملف `.env` بالقيم التالية:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/talabatun_talib?schema=public"
NEXTAUTH_SECRET="your-secret-key-here-generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

4. **إعداد قاعدة البيانات**
```bash
# إنشاء جداول قاعدة البيانات
npx prisma db push

# توليد Prisma Client
npx prisma generate

# إضافة بيانات تجريبية (اختياري)
npm run db:seed
```

5. **تشغيل الخادم التطويري**
```bash
npm run dev
```

6. **فتح المتصفح**
```
http://localhost:3000
```

### حساب تجريبي
بعد تشغيل seed data:
- **البريد**: demo@talabatun.com
- **كلمة المرور**: demo123

## 🗂 هيكل المشروع

```
talabatun-talib/
├── prisma/
│   ├── schema.prisma          # مخطط قاعدة البيانات
│   └── seed.ts                # بيانات تجريبية
├── src/
│   ├── app/
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # المصادقة
│   │   │   ├── dashboard/     # بيانات لوحة التحكم
│   │   │   ├── study-sessions/# جلسات الدراسة
│   │   │   ├── subjects/      # المواد الدراسية
│   │   │   ├── assignments/   # الواجبات
│   │   │   ├── exams/         # الاختبارات
│   │   │   ├── budgets/       # الميزانيات
│   │   │   ├── expenses/      # المصاريف
│   │   │   └── stats/         # الإحصائيات
│   │   ├── auth/
│   │   │   └── signin/        # صفحة تسجيل الدخول
│   │   ├── dashboard/         # لوحة التحكم الرئيسية
│   │   ├── timer/             # مؤقت الدراسة
│   │   ├── subjects/          # إدارة المواد
│   │   ├── budget/            # إدارة الميزانية
│   │   ├── analytics/         # التحليلات
│   │   ├── settings/          # الإعدادات
│   │   ├── layout.tsx         # التخطيط الرئيسي
│   │   ├── page.tsx           # الصفحة الرئيسية
│   │   └── globals.css        # الأنماط العامة
│   ├── components/
│   │   ├── ui/                # مكونات UI الأساسية
│   │   ├── dashboard/         # مكونات لوحة التحكم
│   │   ├── timer/             # مكونات المؤقت
│   │   ├── budget/            # مكونات الميزانية
│   │   └── ...
│   ├── lib/
│   │   ├── prisma.ts          # إعداد Prisma
│   │   └── utils.ts           # دوال مساعدة
│   ├── store/
│   │   ├── timerStore.ts      # حالة المؤقت
│   │   └── userStore.ts       # حالة المستخدم
│   └── types/
│       └── index.ts           # تعريفات TypeScript
├── tailwind.config.js
├── tsconfig.json
├── next.config.mjs
└── package.json
```

## 📊 مخطط قاعدة البيانات

### الجداول الرئيسية:

1. **User** - بيانات المستخدمين
2. **Subject** - المواد الدراسية
3. **StudySession** - جلسات الدراسة
4. **Assignment** - الواجبات
5. **Exam** - الاختبارات
6. **Budget** - الميزانيات الشهرية
7. **Expense** - المصاريف
8. **Achievement** - الإنجازات
9. **Notification** - الإشعارات
10. **UserSettings** - إعدادات المستخدم

## 🚀 النشر على Vercel

### الخطوات:

1. **رفع المشروع على GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **الربط مع Vercel**
   - اذهب إلى [vercel.com](https://vercel.com)
   - اضغط "New Project"
   - اختر مستودع GitHub
   - اضبط إعدادات البناء:
     - Framework Preset: Next.js
     - Root Directory: ./
     - Build Command: npm run build
     - Output Directory: .next

3. **إضافة متغيرات البيئة في Vercel**
   - DATABASE_URL (استخدم خدمة مثل Neon أو Supabase)
   - NEXTAUTH_SECRET
   - NEXTAUTH_URL (رابط موقعك على Vercel)
   - GOOGLE_CLIENT_ID
   - GOOGLE_CLIENT_SECRET

4. **النشر**
   - اضغط "Deploy"
   - سيتم نشر المشروع تلقائياً

### قواعد البيانات المقترحة للنشر:
- [Neon](https://neon.tech) - PostgreSQL مجاني
- [Supabase](https://supabase.com) - PostgreSQL مجاني
- [Railway](https://railway.app) - PostgreSQL مدفوع

## 🔐 إعداد تسجيل الدخول بـ Google

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com)
2. أنشئ مشروعاً جديداً
3. فعّل Google+ API
4. أنشئ OAuth 2.0 credentials
5. أضف URLs المصرح بها:
   - `http://localhost:3000/api/auth/callback/google` (للتطوير)
   - `https://your-domain.vercel.app/api/auth/callback/google` (للإنتاج)
6. انسخ Client ID و Client Secret إلى ملف `.env`

## 🎨 التصميم

التصميم مستوحى من:
- **Notion**: البساطة والوضوح
- **Duolingo**: عناصر التحفيز والألعاب
- **Headspace**: الهدوء والاسترخاء

### الألوان:
- أزرق أساسي: `hsl(221.2, 83.2%, 53.3%)`
- دعم الوضع الداكن والفاتح
- خطوط عربية: Cairo Font

## 📱 التجاوب

الموقع متجاوب تماماً مع:
- الهواتف المحمولة
- الأجهزة اللوحية
- أجهزة سطح المكتب

## 🔮 ميزات مستقبلية مقترحة

- [ ] تطبيق جوال (React Native)
- [ ] إشعارات Push
- [ ] تصدير التقارير PDF
- [ ] وضع عدم الاتصال
- [ ] مزامنة بين الأجهزة
- [ ] مجتمع طلابي
- [ ] دروس جماعية مباشرة

## 📝 الترخيص

MIT License - حرية الاستخدام والتعديل

## 👨‍💻 المساهمة

نرحب بالمساهمات! يرجى فتح Issue أو Pull Request.

## 📞 الدعم

للأسئلة والمشاكل، يرجى فتح issue في GitHub.

---

**تم تطويره بكل ❤️ للطلاب العرب**
