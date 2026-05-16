export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[url('/images/bg-camera.jpg.jpg')] bg-cover bg-fixed bg-center text-white py-16 sm:py-24 flex items-center">
      
      {/* طبقة الظل الداكنة والزجاجية لضمان وضوح النصوص وقراءة تفاصيل الخلفية */}
      <div className="absolute inset-0 bg-black/65 backdrop-blur-[3px] -z-10" />

      <div className="max-w-5xl mx-auto px-4 w-full z-10" dir="rtl">
        
        {/* عنوان الصفحة الرئيسي */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl mb-4 drop-shadow-lg">
            حول المنصة التعليمية
          </h1>
          <div className="h-1.5 w-24 bg-gradient-to-r from-amber-500 to-orange-600 mx-auto rounded-full shadow-lg" />
        </div>

        {/* شبكة الكروت التعريفية الثلاثية - تصميم داكن بارز منير بحواف ذهبية خفيفة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-center">
          
          {/* كارت الجامعة + اللوجوهات الرسمية */}
          <div className="p-8 bg-slate-900/90 border-2 border-amber-500/20 rounded-2xl shadow-2xl flex flex-col items-center justify-center backdrop-blur-lg transform hover:scale-[1.02] transition-all">
            {/* حاوي اللوجوهات متناسق جداً ومضيء */}
            <div className="flex items-center justify-center gap-4 mb-5 bg-white/5 p-3 rounded-xl border border-white/10">
              <img 
                src="/images/ain-shams-logo.png" 
                alt="لوجو جامعة عين شمس" 
                className="h-14 w-auto object-contain drop-shadow-[0_4px_6px_rgba(255,255,255,0.1)]"
              />
              <img 
                src="/images/tasu-logo.jpg" 
                alt="لوجو كلية التربية النوعية" 
                className="h-14 w-auto object-contain rounded-full border-2 border-amber-500/30 shadow-md"
              />
            </div>
            <h3 className="font-black text-xl text-amber-400 mb-2">الجهة التابع لها</h3>
            <p className="text-white font-bold text-base">جامعة عين شمس</p>
            <p className="text-sm text-slate-300 font-medium mt-1">كلية التربية النوعية</p>
          </div>

          {/* كارت القسم */}
          <div className="p-8 bg-slate-900/90 border-2 border-amber-500/20 rounded-2xl shadow-2xl flex flex-col items-center justify-center backdrop-blur-lg transform hover:scale-[1.02] transition-all">
            <div className="text-4xl mb-4 filter drop-shadow-md">📐</div>
            <h3 className="font-black text-xl text-amber-400 mb-2">القسم الأكاديمي</h3>
            <p className="text-white font-bold text-lg">قسم تكنولوجيا التعليم</p>
            <p className="text-sm font-black text-orange-400/90 tracking-widest mt-2 bg-amber-500/10 px-3 py-1 rounded-md">ETASU</p>
          </div>

          {/* كارت المادة */}
          <div className="p-8 bg-slate-900/90 border-2 border-amber-500/20 rounded-2xl shadow-2xl flex flex-col items-center justify-center backdrop-blur-lg transform hover:scale-[1.02] transition-all">
            <div className="text-4xl mb-4 filter drop-shadow-md">💻</div>
            <h3 className="font-black text-xl text-amber-400 mb-2">المادة الدراسية</h3>
            <p className="text-white font-bold text-lg">موقع الويب التعليمي</p>
            <p className="text-sm text-slate-300 font-medium mt-2">مرحلة البكالوريوس - الفرقة الثالثة</p>
          </div>
        </div>

        {/* رؤية المشروع التعليمي ومواصفاته الفنية - تزويد وتكبير المحتوى بالكامل */}
        <div className="bg-slate-900/90 border-2 border-orange-500/30 rounded-2xl text-white p-8 md:p-10 shadow-2xl backdrop-blur-lg">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-amber-400 border-b border-white/10 pb-4">
            <span>🎯</span> رؤية وأهداف المشروع التعليمي
          </h2>
          
          <div className="space-y-6 text-slate-200 text-base md:text-lg leading-relaxed text-right">
            <p>
              تم تصميم وتطوير هذه المنصة الإلكترونية المتكاملة لتكون نموذجاً تطبيقياً متطوراً للبيئات التعليمية الرقمية الذكية، تهدف بالدرجة الأولى إلى توفير بيئة تعليمية تفاعلية مرنة تتجاوز حدود التلقين التقليدي، وتمكّن الطلاب من استيعاب وفهم المادة العلمية الخاصة بمهارات التصوير الفوتوغرافي الرقمي.
            </p>
            
            <p>
              تعتمد المنصة في بنيتها على سيناريوهات تعليمية متكاملة الأدوار، تركز على نواتج التعلم وتراعي الفروق الفردية للمتعلمين من خلال تنظيم المحتوى في وحدات دراسية رقمية منسقة، تُختتم باختبار نهائي شامل لقياس مدى تحقق الأهداف التعليمية المنشودة بدقة.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm font-bold text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-amber-400">⚡</span> تطبيق المعايير التكنولوجية الحديثة في تكنولوجيا التعليم.
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-amber-400">⚡</span> استخدام تقنيات Next.js و Tailwind CSS لتجربة مستخدم سريعة.
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-amber-400">⚡</span> تصميم واجهات مستخدم متجاوبة بالكامل لتناسب الهواتف الذكية والكمبيوتر.
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-amber-400">⚡</span> دمج الوسائط المتعددة لدعم مهارات لقطات الكاميرا الرقمية الإبداعية.
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}