// app/unit2/lesson2/page.jsx

export default function Unit2Lesson2Page() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen" dir="rtl">
      
      {/* البانر العلوي المطور والمدمج مع صورة المعالجة الرقمية (2.jpg) */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 mb-10">
        <div className="flex flex-col md:flex-row items-stretch">
          
          {/* الجانب الأيمن: النص والشرح العريض للدرس */}
          <div className="p-8 bg-gradient-to-br from-indigo-700 via-purple-700 to-slate-900 text-white md:w-1/2 flex flex-col justify-center relative">
            <span className="bg-white/20 text-xs px-3 py-1 rounded-md font-semibold tracking-wide w-fit">
              الوحدة الثانية: مهارات معالجة وتعديل الصور الرقمية
            </span>
            <h1 className="text-3xl font-black mt-4 mb-3 leading-tight">
              الدرس الثاني: معالجة الصور والتعديل اللوني الاحترافي
            </h1>
            <p className="text-indigo-100 text-sm leading-relaxed opacity-90 max-w-lg">
              دليل أكاديمي موسع يغطي آليات تحسين جودة الصور، تصحيح الأخطاء الضوئية، ضبط المنحنيات، وفلسفة "الغرفة المظلمة الرقمية".
            </p>
          </div>

          {/* الجانب الأيسر: عرض صورة المعالجة الرقمية الاحترافية (2.jpg) */}
          <div className="md:w-1/2 relative min-h-[300px] bg-slate-100">
            <img 
              src="/images/jpg.2" 
              alt="تعديل ومعالجة الصور الرقمية بالكاميرا" 
              className="w-full h-full object-cover absolute inset-0"
            />
          </div>

        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* قسم مخرجات التعلم المستهدفة للدرس الثاني */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="text-indigo-600">🎯</span> نواتج التعلم المستهدفة للدرس
          </h2>
          <p className="text-slate-500 text-sm mb-4">بانتهاء دراسة هذا المحتوى التعليمي المكثف، سيكون الطالب قادراً على:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700 list-disc list-inside">
            <li>فهم آلية المعالجة الرقمية (Image Processing) وتأثيرها على جودة البيانات البصرية.</li>
            <li>التمييز بين التصحيح اللوني الأساسي (Color Correction) والتعديل الفني الإبداعي (Color Grading).</li>
            <li>معالجة مشاكل التعريض الضوئي الزائد والناقص باستخدام أدوات السطوع والتباين.</li>
            <li>ضبط ميزان اللون الأبيض بدقة لمعالجة الألوان الدخيلة الناتجة عن إضاءة البيئة المحيطة.</li>
            <li>تحليل مخطط الهيستوجرام (Histogram) لتقييم توزيع الظلال والإضاءة في الصورة.</li>
          </ul>
        </div>

        {/* التأصيل العلمي ومفاهيم المعالجة الرقمية */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-indigo-900 border-b pb-2 border-slate-100">
            💻 علم معالجة الصور الرقمية ومفاهيم التحرير
          </h3>
          <div className="text-slate-600 text-sm leading-relaxed space-y-4">
            <p>
              تُعد عملية المعالجة الرقمية خطوة أساسية لإصلاح العيوب التي قد تنتج أثناء التقاط الصورة، مثل الإضاءة الزائدة أو الظلال الغامقة الشديدة. من خلال التعديل البرمجي، يمكننا إعادة توازن الألوان وجعل الصور تبدو طبيعية ومريحة للعين البشرية، بل وتحويل اللقطة العادية إلى لوحة فنية معبرة تحمل طابعاً درامياً خاصاً.
            </p>
            <p>
              هناك فرق جوهري يجب على الطلاب معرفته؛ وهو أن التصحيح اللوني يهدف إلى إعادة الصورة لطبيعتها الحقيقية كما تراها العين (تعديل الإضاءة والتباين والألوان الأساسية)، بينما التلوين الفني هو مرحلة متقدمة تُضفي صبغة لونية معينة على الصورة لتوصيل إحساس أو مشهد نفسي محدد (مثل استخدام الألوان الدافئة للتعبير عن الحنين أو الباردة للتعبير عن الغموض).
            </p>
          </div>
        </div>

        {/* أساسيات معالجة وتصحيح الصور بالتفصيل في كروت */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-indigo-900 border-b pb-2 border-slate-100">
            🛠️ الأدوات الاستراتيجية في التعديل اللوني الرقمي
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* الكروت الأربعة مبنية بتصميم الدرس الأول */}
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 flex flex-col justify-center">
              <span className="font-bold text-slate-900 text-base block text-center mb-1">⚖️ التوازن اللوني وميزان الأبيض</span>
              <p className="text-slate-600 text-xs leading-relaxed text-center">
                يُستخدم لتعديل درجات الحرارة اللونية في الصورة والتخلص من الإضاءات الصفراء أو الزرقاء الدخيلة. يضمن هذا الإجراء ظهور اللون الأبيض في الصورة كلون أبيض ناصع وحقيقي.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 flex flex-col justify-center">
              <span className="font-bold text-slate-900 text-base block text-center mb-1">☀️ السطوع والتباين</span>
              <p className="text-slate-600 text-xs leading-relaxed text-center">
                التحكم في مستويات السطوع يساعد على زيادة أو تقليل الإضاءة العامة. أما التباين فهو المسؤول عن تحديد الفارق بين المناطق الأكثر إضاءة (Highlights) والمناطق الأكثر ظلاماً (Shadows).
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 flex flex-col justify-center">
              <span className="font-bold text-slate-900 text-base block text-center mb-1">🎨 التشبع والحيوية</span>
              <p className="text-slate-600 text-xs leading-relaxed text-center">
                يعمل التشبع اللوني على زيادة قوة الألوان في الكادر دفعة واحدة، بينما تعمل أداة الحيوية الذكية على رفع تشبع الألوان الباهتة فقط مع الحفاظ على درجات ألوان البشرة الطبيعية.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 flex flex-col justify-center">
              <span className="font-bold text-slate-900 text-base block text-center mb-1">📈 المنحنيات والمستويات</span>
              <p className="text-slate-600 text-xs leading-relaxed text-center">
                تعتبر من الأدوات المتقدمة التي تتيح تحكماً كاملاً ودقيقاً. يمكن من خلالها رفع إضاءة الظلال فقط دون التأثير على المناطق الساطعة، مما يضمن الحفاظ على تفاصيل الصورة.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

     
