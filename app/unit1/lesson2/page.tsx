// app/unit1/lesson2/page.tsx
export default function CameraAnatomyLesson() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-4 md:py-16" dir="rtl">
      <div className="max-w-4xl mx-auto bg-slate-900 border border-white/5 p-6 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden">
        
        {/* خلفية جمالية خفيفة */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* رأس الدرس */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-xl bg-amber-500/10 text-amber-400 text-xs font-black border border-amber-500/20 mb-3">
            الوحدة الأولى: الدرس الثاني
          </span>
          <h1 className="text-2xl md:text-4xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent leading-tight">
            تشريح الكاميرا الرقمية ومكوناتها الأساسية
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full mt-4" />
        </div>

        {/* 📸 مكان عرض الصورة الإبداعية - متظبط على اسم ملفك الحالي بالظبط */}
        <div className="w-full h-64 md:h-[400px] relative rounded-2xl overflow-hidden mb-8 border border-white/10 shadow-lg group">
          <img 
            src="/images/camera-anatomy.jpg.jpg" 
            alt="تشريح الكاميرا الرقمية" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
            <p className="text-xs md:text-sm text-amber-300 font-medium bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5">
              📸 نظرة مقربة على الهندسة الداخلية للعدسات ومستشعر التقاط الضوء
            </p>
          </div>
        </div>

        {/* المحتوى العلمي للدرس */}
        <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
          <p className="text-slate-200 font-medium text-base md:text-lg">
            مرحباً بكم في محطتنا الثانية! لكي نتمكن من التقاط صورة احترافية مبهرة، يجب أولاً أن نفهم كيف تعمل هذه الآلة السحرية من الداخل، وما هي الأجزاء المادية المسؤولة عن تجميع الضوء وترجمته إلى ذكريات رقمية.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            
            <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">👁️</span>
                <h3 className="text-white font-bold">المستشعر الرقمي (Sensor)</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-400">
                هو بمثابة "شبكية العين" للكاميرا. يتكون من ملايين الخلايا الحساسة للضوء (البكسلات)، ووظيفته تحويل أشعة الضوء القادمة عبر العدسة إلى إشارات إلكترونية تصنع تفاصيل الصورة.
              </p>
            </div>

            <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🚪</span>
                <h3 className="text-white font-bold">ستارة الغالق (Shutter)</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-400">
                عبارة عن ستارة ميكانيكية دقيقة جداً تفتح وتغلق بسرعة فائقة (تُحسب بأجزاء من الثانية)؛ لتسمح للضوء بالمرور والوصول للمستشعر لفترة زمنية محددة بدقة.
              </p>
            </div>

            <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">👓</span>
                <h3 className="text-white font-bold">مجموعة العدسات (Lens Elements)</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-400">
                قطع زجاجية مصقولة بعناية فائقة تقوم بجمع أشعة الضوء المشتتة من المحيط الخارجي وتوجيهها وتركيزها (Focus) لتسقط حادة وواضحة تماماً فوق سطح المستشعر.
              </p>
            </div>

            <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🍩</span>
                <h3 className="text-white font-bold">فتحة العدسة (Aperture)</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-400">
                حجاب دائري داخل العدسة يتسع ويضيق ليشبه قزحية عين الإنسان، ويتحكم في كمية الضوء المار داخل الكاميرا، بجانب التحكم في عزل الخلفية (عمق الميدان).
              </p>
            </div>

          </div>

          {/* نصيحة الدرس التفاعلية */}
          <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 flex gap-3 items-center">
            <span className="text-2xl">💡</span>
            <p className="text-xs md:text-sm text-amber-300 font-bold">
              معلومة ملهمة: كلما فهمت التناغم بين هذه الأجزاء الأربعة، كلما تحولت من مجرد شخص يضغط على زر الكاميرا إلى فنان يتحكم في الضوء والزمن!
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}