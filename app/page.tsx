export default function Home() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center">
      <div className="flex justify-center gap-8 mb-8">
        <img src="/tasu-logo.png" alt="TASU" className="h-24 w-auto" />
        <img src="/ain-shams-logo.png" alt="Ain Shams" className="h-24 w-auto" />
      </div>
      
      <h1 className="text-4xl font-extrabold text-blue-900 mb-4">مقرر مواقع الويب التعليمية</h1>
      <p className="text-xl text-slate-600 mb-8">رحلة في عالم التصوير الفوتوغرافي 📸</p>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 inline-block text-right">
        <p className="text-lg"><strong>الطالبة:</strong> سلمى فؤاد أحمد</p>
        <p className="text-lg"><strong>الفرقة:</strong> الثالثة</p>
      </div>

      <div className="mt-12">
        <a href="/units" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition">
          ابدأ التعلم الآن
        </a>
      </div>
    </div>
  );
}