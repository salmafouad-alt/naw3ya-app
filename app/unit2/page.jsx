// app/unit2/page.jsx
import Link from "next/link";

export default function Unit2Page() {
  const lessons = [
    { title: "الدرس الأول: التكوين البصري وتوزيع عناصر الكاميرا", path: "/unit2/lesson1" },
    { title: "الدرس الثاني: معالجة الصور والتعديل اللوني الرقمي", path: "/unit2/lesson2" }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="inline-block p-4 bg-purple-50 rounded-2xl text-purple-600 text-3xl mb-4">🔮</div>
        <h1 className="text-3xl font-bold text-slate-900">الوحدة الثانية: مهارات التصوير المتقدمة</h1>
        <p className="text-slate-500 mt-2">تعميق الفهم الفني عبر الممارسات التقنية الاحترافية وعناصر التكوين</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">الدروس المندرجة تحت الوحدة:</h2>
        {lessons.map((lesson, i) => (
          <Link 
            key={i} 
            href={lesson.path}
            className="flex items-center justify-between p-4 bg-slate-50 hover:bg-purple-50 border border-slate-200 rounded-xl font-medium text-slate-700 hover:text-purple-700 transition-colors"
          >
            <span>{lesson.title}</span>
            <span>←</span>
          </Link>
        ))}
      </div>
    </div>
  );
}