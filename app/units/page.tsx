export default function UnitsPage() {
  const units = [
    {
      id: 1,
      title: "الوحدة الأولى",
      description: "مقدمة في فن التصوير الفوتوغرافي وأساسياته.",
      path: "/unit1",
      imageSrc: "https://placehold.co/600x400/eff6ff/1e3a8a?text=مقدمة+التصوير", // هنا الرابط اللي هتغيريه
      color: "border-r-blue-500"
    },
    {
      id: 2,
      title: "الوحدة الثانية",
      description: "تطبيقات عملية على تصوير الموبايل والتقييم.",
      path: "/unit2",
      imageSrc: "/images/1.jpg",
    }
  ];

  return (
    <div className="p-8 bg-slate-50 min-h-screen" dir="rtl">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">وحدات المقرر الدراسي</h1>
        <p className="text-slate-600">اختر الوحدة لتبدأ التعلم</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {units.map((unit) => (
          <div key={unit.id} className={`bg-white rounded-xl shadow-md overflow-hidden border-r-4 ${unit.color} border-y border-gray-100 flex flex-col`}>
            
            {/* الجزء الخاص بالصورة - الـ src موجود هنا */}
            <div className="h-48 w-full bg-blue-50 relative">
              <img 
                src={unit.imageSrc} 
                alt={unit.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 grow flex flex-col">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{unit.title}</h2>
              <p className="text-gray-600 mb-6 grow italic text-sm">
                {unit.description}
              </p>
              
              <div className="mt-auto">
                <a
                  href={unit.path}
                  className="inline-flex items-center justify-center w-full py-4 px-6 rounded-2xl bg-blue-600 text-white font-bold transition-all hover:bg-blue-700"
                >
                  عرض دروس الوحدة
                  <span className="mr-2">←</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}