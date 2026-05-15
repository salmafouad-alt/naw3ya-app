// lesson2/page.jsx
export default function ExternalLesson2() {
  return (
    <div className="p-8 text-center max-w-md mx-auto my-12 bg-rose-50 border border-rose-200 rounded-xl">
      <h2 className="font-bold text-rose-700 mb-2">⚠️ تنبيه بنية شجرة ملفات Next.js App Router</h2>
      <p className="text-xs text-rose-600 leading-relaxed">
        يتواجد هذا المجلد خارج مجلد <code className="bg-rose-100 px-1 py-0.5 rounded text-rose-800">app</code> الرئيسي، وبالتالي لن يتم اعتباره مساراً (Route) نشطاً في المتصفح. يرجى نقله إلى داخل المسار الصحيح إذا كنت تود تفعيله كصفحة.
      </p>
    </div>
  );
}


     
