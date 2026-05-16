// app/unit1/lesson3/page.tsx
export default function CompositionLesson() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-4 md:py-16" dir="rtl">
      <div className="max-w-5xl mx-auto bg-slate-900 border border-white/5 p-6 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
        
        {/* لمسات جمالية في الخلفية */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* رأس الدرس الإحترافي */}
        <div className="mb-10 text-center md:text-right">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-400 text-xs font-black border border-orange-500/20 mb-4">
            ✨ الوحدة الأولى: الدرس الثالث والأخير
          </span>
          <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent leading-tight mb-4">
            هندسة التكوين والزوايا الإبداعية
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-3xl leading-relaxed">
            التصوير ليس مجرد ضغطة زر، بل هو "فن ترتيب العناصر داخل الكادر". في هذا الدرس سنتعلم كيف تبني صورة تجذب العين وتوصل المعنى من خلال قواعد التكوين والزوايا.
          </p>
        </div>

        {/* 📸 الصورة الأساسية للدرس */}
        <div className="w-full h-72 md:h-[500px] relative rounded-[2.5rem] overflow-hidden mb-12 border border-white/10 shadow-2xl group">
          <img 
            src="/images/composition.jpg.jpg" 
            alt="قواعد التكوين البصري" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-6 right-6 left-6 bg-slate-900/40 backdrop-blur-xl p-4 rounded-2xl border border-white/10">
            <p className="text-sm md:text-base text-amber-200 font-bold text-center">
              "العين لا تراك، بل تتبع الخطوط التي ترسمها لها داخل الكادر"
            </p>
          </div>
        </div>

        {/* القسم الأول: قواعد التكوين */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 font-black">1</div>
            <h2 className="text-2xl font-black text-white">قواعد التكوين الذهبية</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-950/50 rounded-3xl border border-white/5 hover:border-amber-500/30 transition-all">
              <h3 className="text-amber-400 font-bold mb-3">📏 قاعدة الأثلاث (Rule of Thirds)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                تقسيم الكادر بخطين طوليين وعرضيين. وضع موضوعك الأساسي عند نقاط التقاطع يجعل الصورة متوازنة ومثيرة للاهتمام.
              </p>
            </div>

            <div className="p-6 bg-slate-950/50 rounded-3xl border border-white/5 hover:border-orange-500/30 transition-all">
              <h3 className="text-orange-400 font-bold mb-3">🛤️ الخطوط القيادية (Leading Lines)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                استخدام الخطوط الطبيعية مثل الطرق أو الأسوار لتقود عين المشاهد مباشرة نحو العنصر الأساسي في الصورة.
              </p>
            </div>
          </div>
        </section>
        {/* القسم الثاني: الزوايا الإبداعية */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-slate-950 font-black">2</div>
            <h2 className="text-2xl font-black text-white">قوة المنظور والزوايا</h2>
          </div>

          <div className="bg-slate-950/50 p-6 rounded-[2.5rem] border border-white/5 space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">👁️</div>
              <div>
                <h4 className="text-white font-bold mb-1">مستوى العين (Eye Level)</h4>
                <p className="text-sm text-slate-400">الزاوية الطبيعية لخلق تواصل مباشر ومساواة مع المشاهد.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">🐜</div>
              <div>
                <h4 className="text-white font-bold mb-1">زاوية عين النملة (Low Angle)</h4>
                <p className="text-sm text-slate-400">التصوير من أسفل لإعطاء العنصر هيبة، ضخامة، وقوة مسيطرة.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">🦅</div>
              <div>
                <h4 className="text-white font-bold mb-1">زاوية عين الطائر (High Angle)</h4>
                <p className="text-sm text-slate-400">التصوير من أعلى لأسفل لإعطاء نظرة شمولية واسعة للمكان بالكامل.</p>
              </div>
            </div>
          </div>
        </section>

        {/* خاتمة الدرس وملخص */}
        <div className="p-6 rounded-[2rem] bg-gradient-to-br from-amber-500 to-orange-600 shadow-xl shadow-orange-500/10">
          <h3 className="text-xl font-black text-white mb-2">🚀 خلاصة الرحلة</h3>
          <p className="text-white/90 text-sm leading-relaxed">
            الآن أصبحت تمتلك المفاتيح: تعرفت على الكاميرا، والآن تعلمت كيف تهندس الكادر. أنت جاهز تماماً للانتقال للوحدة الثانية!
          </p>
        </div>

      </div>
    </div>
  );
}