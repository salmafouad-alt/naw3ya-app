// app/page.tsx (الجزء الأول - العناوين والشارات)
import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 dir-rtl" dir="rtl">
      
      {/* الحاوية الرئيسية أصبحت شفافة وبخلفية بلورية ناعمة لإبراز النجوم وراها */}
      <div className="max-w-4xl w-full text-center space-y-8 bg-slate-900/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative z-10 transition-all hover:border-orange-500/30">
        
        {/* شارة علوية منورة */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold tracking-wide backdrop-blur-sm">
          ✨ مقرر مواقع الويب التعليمية
        </div>

        {/* العناوين الرئيسية المضيئة */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
            منصة التعلم الذكي
            <span className="block mt-2 bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-sm">
              لعالم التصوير الفوتوغرافي
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-300 font-medium leading-relaxed">
            مرحباً بكم في منصتنا التعليمية المتطورة، المصممة خصيصاً لإبحار المتعلمين في جماليات الصورة، تقنيات الكاميرا، وأساسيات اللقطة الرقمية المبدعة.
          </p>
        </div>
       {/* بطاقات البيانات الشخصية الشفافة والأنيقة */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right max-w-3xl mx-auto pt-4">
          
          {/* بطاقة إعداد الطالبة */}
          <div className="bg-slate-950/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm shadow-inner">
            <div className="flex items-center gap-2 mb-3 text-orange-400 font-bold border-b border-white/5 pb-2">
              👤 إعداد الطالبة
            </div>
            <div className="space-y-1">
              <p className="text-lg font-black text-white">سلمى فؤاد أحمد</p>
              <p className="text-sm text-slate-400">الفرقة الثالثة - تكنولوجيا التعليم</p>
            </div>
          </div>

          {/* بطاقة الإشراف العلمي */}
          <div className="bg-slate-950/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm shadow-inner">
            <div className="flex items-center gap-2 mb-3 text-orange-400 font-bold border-b border-white/5 pb-2">
              🎓 تحت إشراف
            </div>
            <div className="space-y-1 text-slate-200 font-bold text-sm md:text-base">
              <p>د/ أمل حسان</p>
              <p>د/ محمد عقل</p>
            </div>
          </div>

        </div>

        {/* أزرار الانتقال التفاعلية */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <Link 
            href="/units" 
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black px-8 py-3.5 rounded-xl shadow-lg shadow-orange-600/20 transition-all transform hover:-translate-y-0.5 text-center"
          >
            تصفح الوحدات الدراسية 🚀
          </Link>
          <Link 
            href="/about" 
            className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-bold px-8 py-3.5 rounded-xl border border-white/10 backdrop-blur-sm transition-all transform hover:-translate-y-0.5 text-center"
          >
            عن المنصة
          </Link>
        </div>

      </div>
    </div>
  );
} 