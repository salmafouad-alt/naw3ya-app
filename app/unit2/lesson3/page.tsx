// app/unit2/lesson3/page.tsx
export default function DigitalEditingLesson() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-4 md:py-16" dir="rtl">
      <div className="max-w-5xl mx-auto bg-slate-900 border border-white/5 p-6 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
        
        {/* لمسات جمالية خلفية سحرية */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* رأس الدرس الدسم */}
        <div className="mb-10 text-center md:text-right">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-black border border-amber-500/20 mb-4">
            🎨 الوحدة الثانية: الدرس الثالث والأخير
          </span>
          <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-amber-500 bg-clip-text text-transparent leading-tight mb-4">
            معالجة وتصدير الصور الرقمية
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-3xl leading-relaxed">
            التقاط الصورة بالفوتوغرافيا هو نصف المشوار فقط؛ النصف الآخر والأكثر سحراً يكتمل داخل "غرف التحميض الرقمية". سنتعلم هنا كيف نبرز جماليات اللقطة ونجهزها للنشر الاحترافي.
          </p>
        </div>

        {/* 📸 الصورة الأساسية للدرس */}
        <div className="w-full h-72 md:h-[500px] relative rounded-[2.5rem] overflow-hidden mb-12 border border-white/10 shadow-2xl group">
          <img 
            src="/images/editing.jpg.jpg" 
            alt="معالجة وتعديل الصور الرقمية" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-6 right-6 left-6 bg-slate-900/40 backdrop-blur-xl p-4 rounded-2xl border border-white/10">
            <p className="text-sm md:text-base text-purple-300 font-bold text-center">
              "التعديل ليس تزييفاً للواقع، بل هو إعادة إظهار الألوان كما رأتها روحك أثناء اللقطة"
            </p>
          </div>
        </div>

        {/* القسم الأول: أساسيات المعالجة الرقمية */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center text-slate-950 font-black">1</div>
            <h2 className="text-2xl font-black text-white">خطوات التعديل الأساسية (The Post-Processing)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-950/50 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all">
              <h3 className="text-purple-400 font-bold mb-3">🌡️ توازن اللون الأبيض (White Balance)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                الخطوة الأولى والأساسية؛ نحدد فيها مدى "دفء" أو "برودة" الصورة للتخلص من الإضاءات الصفراء أو الزرقاء الزائدة التي تسببها اللمبات أو أشعة الشمس، لتظهر الألوان حقيقية تماماً.
              </p>
            </div>

            <div className="p-6 bg-slate-950/50 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-all">
              <h3 className="text-pink-400 font-bold mb-3">🌗 الظلال والإضاءات القوية (Highlights & Shadows)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                التحكم في المساحات المظلمة والمضيئة. نقوم بخفض الـ Highlights لاستعادة التفاصيل المفقودة في السماء المشرقة، ونرفع الـ Shadows لإظهار التفاصيل المخفية في الظلال المعتمة.
              </p>
            </div>
          </div>
        </section>

        {/* القسم الثاني: صيغ الملفات والتصدير */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center text-slate-950 font-black">2</div>
            <h2 className="text-2xl font-black text-white">هندسة التصدير وصيغ الصور الشائعة</h2>
          </div>

          <div className="bg-slate-950/50 p-6 rounded-[2.5rem] border border-white/5 space-y-6">
            <p className="text-slate-300">بعد الانتهاء من التعديل الفني، يجب حفظ وتصدير الملف بالصيغة المناسبة للهدف المطلوب:</p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">💎</div>
                <div>
                  <h4 className="text-white font-bold mb-1">صيغة RAW (الخام للمحترفين)</h4>
                  <p className="text-sm text-slate-400">تحتفظ بجميع البيانات والمعلومات غير المضغوطة التي التقطها مستشعر الكاميرا. تعطي حرية خرافية في التعديل دون خسارة الجودة، ولكن مساحتها ضخمة جداً.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">🌐</div>
                <div>
                  <h4 className="text-white font-bold mb-1">صيغة JPEG (الصيغة العالمية)</h4>
                  <p className="text-sm text-slate-400">الصيغة الأكثر انتشاراً؛ ممتازة للنشر على الويب وشبكات التواصل الاجتماعي لامتلاكها حجم ملف مضغوط وخفيف مع الحفاظ على جودة بصرية مريحة جداً للعين.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">🎭</div>
                <div>
                  <h4 className="text-white font-bold mb-1">صيغة PNG (الشفافية العالية)</h4>
                  <p className="text-sm text-slate-400">تُستخدم بكثرة عندما نحتاج للاحتفاظ بخلفية شفافية (مثل الشعارات والرسومات الرقمية)، وتتميز بأن ضغطها للملف لا يفقد الصورة أي تفاصيل حادة.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* خاتمة المنهج الإبداعية */}
        <div className="p-8 rounded-[2rem] bg-gradient-to-br from-purple-600 via-pink-600 to-amber-600 shadow-xl shadow-orange-500/10">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-4xl">🏆</div>
            <div>
              <h3 className="text-xl font-black text-white mb-2">مبارك يا بطل! أتممت المنهج الدراسي بنجاح</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                لقد قطعت رحلة تعليمية رائعة؛ من فهم طبيعة الضوء وتكوين الكادر، وحتى إخراج وتصدير صورك الرقمية بشكل احترافي. أنت الآن على أتم الاستعداد لدخول "الاختبار النهائي الشامل" وقياس مهاراتك الإبداعية!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}