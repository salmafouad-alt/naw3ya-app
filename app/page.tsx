// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
      {/* الخلفية المزخرفة الذكية من Tailwind 4 */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(100%_100%_at_top_right,var(--color-indigo-100)_0%,transparent_100%)] opacity-70 blur-3xl" />
      
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* وسم المادة */}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-6">
          ✨ مقرر: مواقع الويب التعليمية
        </span>

        {/* العنوان الرئيسي */}
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl mb-6 leading-tight">
          منصة التعلم الذكي <br />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            لعالم التصوير الفوتوغرافي
          </span>
        </h1>

        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
          مرحباً بكم في منصتنا التعليمية المتطورة المصممة خصيصاً لإبحار المتعلمين في جماليات الصورة وأساسيات اللقطة الرقمية المبدعة.
        </p>

        {/* بطاقة بيانات الطالب والإشراف */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-xl shadow-slate-100 max-w-2xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
          <div className="border-l md:border-l border-slate-100 pl-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">إعداد الطالبة</h3>
            <p className="text-xl font-bold text-slate-900">سلمى فؤاد أحمد</p>
            <p className="text-sm font-medium text-slate-500">الفرقة الثالثة - تكنولوجيا التعليم</p>
          </div>
          <div className="space-y-3 md:pr-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">تحت إشراف</h3>
            <p className="text-base font-semibold text-slate-800">د/ أمل حسان</p>
            <p className="text-base font-semibold text-slate-800">د/ محمد عادل</p>
          </div>
        </div>

        {/* أزرار الانتقال والعمليات */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link 
            href="/units" 
            className="rounded-xl bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 hover:shadow-xl transition-all"
          >
            تصفح الوحدات الدراسية ←
          </Link>
          <Link 
            href="/about" 
            className="rounded-xl bg-white px-8 py-4 text-base font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            عن المنصة
          </Link>
        </div>
      </div>
    </div>
  );
}