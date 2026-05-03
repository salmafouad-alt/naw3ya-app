export default function Unit1lesson1() {
  return (
    <div className="p-8 bg-white min-h-screen" dir="rtl">
      {/* 1. عنوان الدرس */}
      <h1 className="text-3xl font-bold text-blue-900 mb-6">الوحدة الأولى: الدرس الأول</h1>

      {/* 2. كود الصورة اللي أخدناه من الدكتور مع تعديل بسيط */}
      <div className="h-64 w-full relative rounded-2xl overflow-hidden shadow-lg mb-8">
        <img 
          src="/images/1.jpg" 
          alt="شرح الدرس"
          className="w-full h-full object-cover"
        />
      </div>

      {/* 3. مكان كتابة شرح الدرس */}
      <div className="prose max-w-none text-gray-700 leading-relaxed">
        <p className="text-xl">
          هنا تقدري تبدأي تكتبي محتوى الدرس الأول...
        </p>
      </div>
    </div>
  );
}


     
