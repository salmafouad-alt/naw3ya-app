export default function Unit2Lesson1Page() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen" dir="rtl">
      
      {/* قسم الترويسة العلوية مدمج مع صورة التكوين البصري */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 mb-10">
        <div className="flex flex-col md:flex-row items-stretch">
          
          {/* الجانب الأيمن: النص والشرح العريض */}
          <div className="p-8 bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 text-white md:w-1/2 flex flex-col justify-center">
            <span className="bg-white/20 text-xs px-3 py-1 rounded-md font-semibold tracking-wide w-fit">
              الوحدة الثانية: مهارات التصوير المتقدمة
            </span>
            <h1 className="text-3xl font-black mt-4 mb-3 leading-tight">
              الدرس الأول: قواعد التكوين البصري داخل الكادر
            </h1>
            <p className="text-emerald-100 text-sm leading-relaxed opacity-90">
              ترتيب العناصر البصرية وصناعة توازن مريح للعين باستخدام قواعد احترافية تضفي عمقاً وقيمة جمالية على الصورة الفوتوغرافية.
            </p>
          </div>

          {/* الجانب الأيسر: عرض صورة التكوين البصري (1.jpg) */}
          <div className="md:w-1/2 relative min-h-[250px] bg-slate-100">
            <img 
              src="/images/1.jpg" 
              alt="قواعد التكوين البصري والتقاط اللقطة" 
              className="w-full h-full object-cover absolute inset-0"
            />
          </div>

        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* قسم أهداف ومخرجات الدرس */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="text-emerald-600">🎯</span> نواتج التعلم المستهدفة للدرس
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 list-disc list-inside">
            <li>فهم آلية توزيع العناصر داخل كادر الكاميرا بنجاح.</li>
            <li>تطبيق "قاعدة الأثلاث" أثناء التقاط الصور بشكل عملي.</li>
            <li>استغلال الخطوط القيادية والتأطير الطبيعي لعمق الصورة.</li>
            <li>تجنب الأخطاء الشائعة في توسيط العناصر العشوائية.</li>
          </ul>
        </div>

        {/* المحتوى العلمي المبسط */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-teal-900 border-b pb-2 border-slate-100">
            📐 مفهوم التكوين البصري (Composition)
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            التكوين ليس مجرد توجيه الكاميرا والتقاط زر التصوير؛ بل هو علم وفن تنظيم العناصر المتاحة داخل الإطار بشكل يوجه عين المشاهد مباشرة إلى العنصر الأساسي المراد إبرازه (الهدف البصري)، ليعطي الصورة حكاية ومعنى عميق.
          </p>
        </div>

      </div>
    </div>
  );
}


     
