export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12" dir="rtl">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">حول المنصة التعليمية</h1>
        <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-center">
        {/* كارت الجامعة + اللوجوهات الرسمية */}
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          {/* حاوي اللوجوهات لتظهر بشكل متناسق ومصقول */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <img 
              src="/images/ain-shams-logo.png" 
              alt="لوجو جامعة عين شمس" 
              className="h-14 w-auto object-contain"
            />
            <img 
              src="/images/tasu-logo.jpg" 
              alt="لوجو كلية التربية النوعية" 
              className="h-14 w-auto object-contain rounded-full"
            />
          </div>
          <h3 className="font-bold text-lg text-slate-900 mb-1">الجهة التابع لها</h3>
          <p className="text-slate-600 font-medium text-sm">جامعة عين شمس</p>
          <p className="text-xs text-slate-400">كلية التربية النوعية</p>
        </div>

        {/* كارت القسم */}
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          <div className="text-3xl mb-2">📐</div>
          <h3 className="font-bold text-lg text-slate-900 mb-1">القسم</h3>
          <p className="text-slate-600 font-medium text-sm">قسم تكنولوجيا التعليم</p>
          <p className="text-xs text-slate-400">ETASU</p>
        </div>

        {/* كارت المادة */}
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          <div className="text-3xl mb-2">💻</div>
          <h3 className="font-bold text-lg text-slate-900 mb-1">المادة</h3>
          <p className="text-slate-600 font-medium text-sm">مواقع الويب التعليمية</p>
          <p className="text-xs text-slate-400">الفرقة الثالثة</p>
        </div>
      </div>

      {/* رؤية المشروع التعليمي */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl text-white p-8 shadow-xl">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>🎯</span> رؤية المشروع التعليمي
        </h2>
        <p className="leading-relaxed text-indigo-100 text-sm md:text-base">
          تم تصميم وتطوير هذه المنصة الإلكترونية لتوفير بيئة تعليمية تفاعلية مرنة، تمكّن الطلاب من استيعاب المادة العلمية الخاصة بالتصوير الفوتوغرافي عبر سيناريوهات تعليمية متكاملة الأدوار، تركز على نواتج التعلم وتطبيق المعايير التكنولوجية الحديثة في تصميم المواقع تلبية لمتطلبات قسم تكنولوجيا التعليم.
        </p>
      </div>
    </div>
  );
}