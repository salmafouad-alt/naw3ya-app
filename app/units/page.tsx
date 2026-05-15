import Link from "next/link";

export default function UnitsPage() {
  const units = [
    {
      id: "unit1",
      title: "الوحدة الأولى: مدخل إلى التصوير الرقمي",
      icon: "📸",
      color: "from-blue-600 to-indigo-700",
      lightColor: "bg-blue-50",
      textColor: "text-blue-700",
      desc: "رحلة استكشافية في أساسيات ومفاهيم التصوير الفوتوغرافي وأهميته في التعبير الإبداعي وتوثيق تفاصيل الحياة.",
      lessons: [
        { name: "مقدمة عن التصوير الفوتوغرافي", path: "/unit1/lesson1", duration: "10 دقائق" }
      ]
    },
    {
      id: "unit2",
      title: "الوحدة الثانية: مهارات التصوير المتقدمة",
      icon: "🎨",
      color: "from-emerald-600 to-teal-700",
      lightColor: "bg-emerald-50",
      textColor: "text-emerald-700",
      desc: "انتقالة نوعية نحو التطبيقات العملية المتقدمة وآليات إنتاج وإعداد اللقطات الاحترافية ومعالجة الصور.",
      lessons: [
        { name: "التكوين البصري", path: "/unit2/lesson1", duration: "15 دقيقة" },
        { name: "معالجة الصور الرقمية", path: "/unit2/lesson2", duration: "20 دقيقة" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* رأس الصفحة بتصميم جذاب */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            المسيرة <span className="text-blue-600">التعليمية</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            اختر محطتك القادمة واستكشف عالم التصوير الفوتوغرافي من خلال وحدات دراسية مصممة بعناية لتنمية مهاراتك.
          </p>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-6 rounded-full" />
        </div>

        {/* عرض الوحدات */}
        <div className="grid grid-cols-1 gap-12">
          {units.map((unit) => (
            <div 
              key={unit.id} 
              className="group bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex flex-col lg:flex-row">
                
                {/* الجزء الأيمن: عنوان الوحدة */}
                <div className={`lg:w-1/3 p-8 bg-gradient-to-br ${unit.color} text-white flex flex-col justify-center relative overflow-hidden`}>
                  <div className="absolute -right-8 -bottom-8 text-9xl opacity-10 rotate-12">
                    {unit.icon}
                  </div>
                  <div className="relative z-10">
                    <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs font-bold mb-4 backdrop-blur-md">
                      وحدة دراسية
                    </span>
                    <h2 className="text-3xl font-black mb-4 leading-tight">
                      {unit.title}
                    </h2>
                    <p className="text-blue-50 text-sm leading-relaxed opacity-90">
                      {unit.desc}
                    </p>
                  </div>
                </div>

                {/* الجزء الأيسر: الدروس */}
                <div className="lg:w-2/3 p-8 md:p-10 bg-white">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-bold text-slate-800">الدروس والمحاضرات</h3>
                    <span className={`text-xs font-bold ${unit.textColor} ${unit.lightColor} px-3 py-1 rounded-lg`}>
                      {unit.lessons.length} دروس متاحة
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {unit.lessons.map((lesson, idx) => (
                      <Link 
                        key={idx} 
                        href={lesson.path}
                        className="group/item relative flex flex-col p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className={`w-10 h-10 rounded-xl ${unit.lightColor} ${unit.textColor} flex items-center justify-center font-black text-sm group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors`}>
                            {idx + 1}
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                            {lesson.duration}
                          </span>
                        </div>
                        <h4 className="text-slate-800 font-bold group-hover/item:text-blue-700 transition-colors">
                          {lesson.name}
                        </h4>
                        <div className="mt-4 flex items-center text-xs font-bold text-blue-600 opacity-0 group-hover/item:opacity-100 transition-opacity">
                          ابدأ الدرس الآن <span className="mr-2">←</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* تذييل الصفحة */}
        <div className="mt-20 text-center text-slate-400 text-sm">
          <p>جميع الحقوق محفوظة للمنصة التعليمية © 2026</p>
        </div>

      </div>
    </div>
  );
}