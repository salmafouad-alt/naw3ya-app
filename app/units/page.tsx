// app/units/page.tsx
import Link from "next/link";

export default function UnitsPage() {
  const units = [
    {
      id: "unit1",
      title: "الوحدة الأولى: مدخل إلى التصوير الرقمي",
      icon: "📸",
      color: "from-amber-600 to-orange-700", // درجات ذهبية برتقالية تتماشى مع الهوية الجديدة
      lightColor: "bg-amber-500/10",
      textColor: "text-amber-400",
      desc: "رحلة استكشافية في أساسيات ومفاهيم التصوير الفوتوغرافي وأهميته في التعبير الإبداعي وتوثيق تفاصيل الحياة وعلم تشريح الكاميرا.",
      lessons: [
        { name: "الدرس الأول: مقدمة عن التصوير الفوتوغرافي", path: "/unit1/lesson1", duration: "10 دقائق" },
        { name: "الدرس الثاني: تشريح الكاميرا ومكوناتها", path: "/unit1/lesson2", duration: "15 دقيقة" },
        { name: "الدرس الثالث: زوايا اللقطة الإبداعية", path: "/unit1/lesson3", duration: "12 دقيقة" }
      ]
    },
    {
      id: "unit2",
      title: "الوحدة الثانية: مهارات التصوير المتقدمة",
      icon: "🎨",
      color: "from-orange-600 to-yellow-600",
      lightColor: "bg-orange-500/10",
      textColor: "text-orange-400",
      desc: "انتقالة نوعية نحو التطبيقات العملية المتقدمة، وآليات هندسة التكوين البصري، وإتقان مثلث التعريض ومعالجة الصور الرقمية.",
      lessons: [
        { name: "الدرس الأول: التكوين البصري وقواعد الكادر", path: "/unit2/lesson1", duration: "15 دقيقة" },
        { name: "الدرس الثاني: مثلث التعريض وفن الإضاءة", path: "/unit2/lesson2", duration: "25 دقيقة" },
        { name: "الدرس الثالث: معالجة وتصدير الصور الرقمية", path: "/unit2/lesson3", duration: "20 دقيقة" }
      ]
    }
  ];

  return (
    // تغيير الخلفية للون الكحلي السادة الفخم المتناسق مع الرئيسية
    <div className="min-h-screen bg-slate-950 py-16 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* رأس الصفحة بتصميم متناسق مع الرئيسية */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-xl bg-amber-500/10 px-4 py-2 text-sm font-black text-amber-300 ring-1 ring-inset ring-amber-400/20 mb-4 shadow-md">
            📚 المسار الأكاديمي للمقرر
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            المسيرة <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">التعليمية للطلاب</span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            اختر محطتك القادمة واستكشف عالم التصوير الفوتوغرافي من خلال وحدات دراسية مصممة بعناية لتنمية مهاراتك الإبداعية والتقنية.
          </p>
        </div>

        {/* عرض الوحدات */}
        <div className="grid grid-cols-1 gap-12">
          {units.map((unit) => (
            <div 
              key={unit.id} 
              className="group bg-slate-900 rounded-[2rem] shadow-2xl border border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
            >
              <div className="flex flex-col lg:flex-row">
                
                {/* الجزء الأيمن: عنوان الوحدة */}
                <div className={`lg:w-1/3 p-8 bg-gradient-to-br ${unit.color} text-white flex flex-col justify-center relative overflow-hidden`}>
                  <div className="absolute -right-8 -bottom-8 text-9xl opacity-10 rotate-12">
                    {unit.icon}
                  </div>
                  <div className="relative z-10">
                    <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs font-bold mb-4 backdrop-blur-md">
                      وحدة دراسية متكاملة
                    </span>
                    <h2 className="text-2xl md:text-3xl font-black mb-4 leading-tight">
                      {unit.title}
                    </h2>
                    <p className="text-orange-50 text-sm leading-relaxed opacity-90 font-medium">
                      {unit.desc}
                    </p>
                  </div>
                </div>

                {/* الجزء الأيسر: الدروس */}
                <div className="lg:w-2/3 p-8 md:p-10 bg-slate-900">
                  <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span>الدروس والمحاضرات المقررة</span> 📖
                    </h3>
                    <span className={`text-xs font-black text-amber-300 ${unit.lightColor} px-3 py-1.5 rounded-xl border border-amber-500/20`}>
                      {unit.lessons.length} دروس متاحة بالوحدة
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {unit.lessons.map((lesson, idx) => (
                      <Link 
                        key={idx} 
                        href={lesson.path}
                        className="group/item relative flex flex-col p-5 rounded-2xl border border-white/5 bg-slate-950 hover:bg-slate-900/50 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className={`w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-black text-sm group-hover/item:bg-gradient-to-r group-hover/item:from-amber-500 group-hover/item:to-orange-600 group-hover/item:text-white transition-all duration-300`}>
                            {idx + 1}
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                            ⏱️ {lesson.duration}
                          </span>
                        </div>
                        <h4 className="text-slate-200 font-bold group-hover/item:text-amber-400 transition-colors text-sm md:text-base">
                          {lesson.name}
                        </h4>
                        <div className="mt-4 flex items-center text-xs font-bold text-orange-400 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                          ابدأ الدراسة الآن <span className="mr-2">←</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}