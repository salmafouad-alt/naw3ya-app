export default function LessonTwo() {
  const evaluationSteps = [
    {
      stage: "التقييم الذاتي",
      teacherRole: "مناقشة المتعلمين حول الأدوات والزوايا",
      studentRole: "المشاركة في الحوار ومراجعة الصور",
      tools: "الموبايل / شاشة العرض",
      duration: "5 دقائق"
    },
    {
      stage: "عرض النتائج",
      teacherRole: "توجيه الطلاب لعرض أفضل اللقطات",
      studentRole: "شرح فكرة الصورة الملتقطة",
      tools: "الصور الشخصية",
      duration: "10 دقائق"
    }
  ];

  return (
    <div className="p-8 bg-slate-50 min-h-screen" dir="rtl">
      {/* رأس الصفحة */}
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">الدرس الثاني: تطبيقات عملية</h1>
        <p className="text-slate-600">مرحلة التقييم وعرض النتائج النهائية</p>
      </header>

      {/* قسم عرض النتائج التطبيقي */}
      <section className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold mb-4 text-blue-800">مرحلة التقييم الذاتي</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            يتم في هذه المرحلة مناقشة المتعلمين حول الأدوات المستخدمة والزاوية التي تم شرحها مسبقاً (الموبايل).
          </p>
          <div className="flex items-center gap-3 text-sm font-semibold text-blue-600 bg-blue-50 p-3 rounded-lg inline-flex">
            <span>⏱️ الزمن: 5 دقائق</span>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-lg flex flex-col justify-center items-center text-center">
          <span className="text-4xl mb-4">📷</span>
          <h3 className="text-xl font-bold mb-2">معرض المبدعين</h3>
          <p className="text-slate-400 text-sm italic">
            &quot;التصوير ليس مجرد ضغطة زر بل هو رؤية فنية للعالم&quot;
          </p>
        </div>
      </section>

      {/* جدول السيناريو التعليمي */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-200">
        <table className="w-full text-right border-collapse">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-5 text-lg">المرحلة</th>
              <th className="p-5 text-lg">دور المعلمة</th>
              <th className="p-5 text-lg">دور المتعلم</th>
              <th className="p-5 text-lg">الوسائل</th>
              <th className="p-5 text-lg">الزمن</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {evaluationSteps.map((step, index) => (
              <tr key={index} className="hover:bg-blue-50/50 transition-colors">
                <td className="p-5 font-bold text-slate-700">{step.stage}</td>
                <td className="p-5 text-slate-600">{step.teacherRole}</td>
                <td className="p-5 text-slate-600">{step.studentRole}</td>
                <td className="p-5 text-blue-600 font-medium">{step.tools}</td>
                <td className="p-5 text-slate-500">{step.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* زر الاختبار النهائي */}
      <div className="mt-12 flex justify-center">
        <a
          href="/exam"
          className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-lg transition-transform hover:scale-105"
        >
          الانتقال إلى الاختبار النهائي
        </a>
      </div>
    </div>
  );
}

     
