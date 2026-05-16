// app/unit1/lesson1/page.tsx (الجزء الأول - العناوين والفيديو)
import React from 'react';
import Link from 'next/link';

export default function LessonOnePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 dir-rtl" dir="rtl">
      
      {/* رأس الدرس */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-block px-4 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-bold border border-amber-500/20">
          الوحدة الأولى: أساسيات التصوير 📸
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-white">
          الدرس الأول: مفهوم التصوير الفوتوغرافي وأهميته
        </h1>
      </div>

      {/* 🎥 قسم مشغل الفيديو المحلي المتناسق مع اسم ملفك الثنائي */}
      <div className="bg-slate-900/60 border border-white/10 p-4 md:p-6 rounded-2xl backdrop-blur-md shadow-2xl mb-12">
        <h2 className="text-xl font-bold text-orange-400 mb-4 flex items-center gap-2">
          🎥 فيديو الشرح التفاعلي
        </h2>
        
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/5 shadow-inner bg-black">
          <video 
            src="/images/lesson1-video.mp4.mp4" 
            controls 
            preload="metadata"
            className="w-full h-full object-contain"
          />
        </div>
        
        <p className="text-sm text-slate-400 mt-3 text-center">
          💡 شاهد فيديو الشرح بتركيز لتتعرف على البداية السحرية لعالم الضوء والظلال.
        </p>
      </div>
      {/* محتوى الدرس المكتوب المعزز للفيديو */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right">
        
        {/* بطاقة المفهوم */}
        <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-3 border-b border-white/5 pb-2">
            💡 ما هو التصوير الفوتوغرافي؟
          </h3>
          <p className="text-slate-300 leading-relaxed text-sm md:text-base">
            التصوير الفوتوغرافي هو فن وعلم التقاط الصور بواسطة الضوء. كلمة "فوتوغرافي" مشتقة من اليونانية وتعني <span className="text-amber-400 font-bold">"الرسم بالضوء"</span>، حيث تقوم الكاميرا بحبس الأشعة الضوئية المنعكسة من الأجسام لتسجيلها وتخليد اللحظة.
          </p>
        </div>

        {/* بطاقة الأهمية */}
        <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-3 border-b border-white/5 pb-2">
            🌟 أهمية التصوير في حياتنا
          </h3>
          <ul className="text-slate-300 space-y-2 text-sm md:text-base list-disc list-inside">
            <li><span className="text-orange-400 font-bold">توثيق التاريخ:</span> حفظ اللحظات والأحداث التاريخية والشخصية.</li>
            <li><span className="text-orange-400 font-bold">وسيلة تعبيرية:</span> نقل مشاعر وأفكار المصور بدون كلمات.</li>
            <li><span className="text-orange-400 font-bold">أداة تعليمية وتجارية:</span> أساسي في الإعلانات، الصحافة، ومواقع الويب.</li>
          </ul>
        </div>

      </div>

      {/* أزرار التنقل السفلية */}
      <div className="mt-12 flex justify-center">
        <Link 
          href="/units" 
          className="bg-white/5 hover:bg-white/10 text-white font-bold px-6 py-2.5 rounded-xl border border-white/10 transition-all"
        >
          ⬅️ العودة للوحدات
        </Link>
      </div>

    </div>
  );
}

     
