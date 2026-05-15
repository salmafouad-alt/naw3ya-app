// app/unit1/page.jsx
import Link from "next/link";

export default function Unit1Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-center">
      <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6 shadow-inner">
        📸
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-4">الوحدة الأولى: مدخل إلى التصوير الرقمي</h1>
      <p className="text-slate-600 max-w-xl mx-auto mb-8 leading-relaxed">
        أهلاً بك في أولى محطات رحلتنا التعليمية! تهدف هذه الوحدة إلى إكسابك المفاهيم الأساسية للتصوير، واستيعاب قيمته الفنية والعملية في حياتنا التكنولوجية المعاصرة.
      </p>

      <div className="bg-white p-6 rounded-xl border border-slate-200 text-right max-w-md mx-auto shadow-sm">
        <h2 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">📂 درس الوحدة المعتمد:</h2>
        <Link 
          href="/unit1/lesson1"
          className="block p-4 rounded-lg bg-slate-50 hover:bg-blue-50 hover:text-blue-600 font-semibold border border-slate-200/60 text-slate-700 transition-colors"
        >
          📄 الدرس الأول: مقدمة عن التصوير الفوتوغرافي
        </Link>
      </div>
    </div>
  );
}

