const scenario = [
  { stage: "المقدمة", teacher: "تسأل: من يحب التصوير", student: "يشاركوا بإجابة", tools: "موبايل", time: "5 دقائق" },
  { stage: "التعريف", teacher: "تشرح: التصوير هو التقاط صور بالكاميرا", student: "يسمعوا الشرح", tools: "صور توضيحية", time: "5 دقائق" },
  { stage: "أنواع التصوير", teacher: "تعرض صور (أشخاص - أماكن - طبيعة)", student: "يحددوا نوع التصوير", tools: "كروت توضيحية", time: "7 دقائق" },
];

export default function LessonOne() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <nav className="mb-8 text-sm text-slate-500">الوحدات {'>'} الوحدة الأولى {'>'} الدرس الأول</nav>
      <h1 className="text-3xl font-bold mb-8 text-blue-900">الدرس الأول: رحلة في عالم التصوير</h1>
      
      <div className="overflow-x-auto shadow-xl rounded-xl border border-slate-200">
        <table className="w-full text-right bg-white">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-4">المرحلة</th>
              <th className="p-4">دور المعلمة</th>
              <th className="p-4">دور المتعلم</th>
              <th className="p-4">الوسائل</th>
              <th className="p-4">الزمن</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {scenario.map((item, index) => (
              <tr key={index} className="hover:bg-blue-50 transition">
                <td className="p-4 font-bold">{item.stage}</td>
                <td className="p-4">{item.teacher}</td>
                <td className="p-4">{item.student}</td>
                <td className="p-4 text-sm text-blue-600 bg-blue-50/50">{item.tools}</td>
                <td className="p-4">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
