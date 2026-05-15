export default function Unit1Lesson1Page() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen" dir="rtl">
      
      {/* قسم الترويسة العلوية مدمج مع صورة الكاميرات الاحترافية */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 mb-10">
        <div className="flex flex-col md:flex-row items-stretch">
          
          {/* الجانب الأيمن: النص والترحيب والبيانات */}
          <div className="p-8 bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 text-white md:w-1/2 flex flex-col justify-center">
            <span className="bg-white/20 text-xs px-3 py-1 rounded-md font-semibold tracking-wide w-fit">
              الوحدة الأولى: مدخل إلى عالم التصوير
            </span>
            <h1 className="text-3xl font-black mt-4 mb-3 leading-tight">
              الدرس الأول: مفهوم التصوير الفوتوغرافي وأهميته
            </h1>
            <p className="text-blue-100 text-sm leading-relaxed opacity-90">
              اكتشاف أساسيات التقاط الضوء، وفهم كيف تحولت الكاميرا من مجرد أداة توثيقية إلى لغة بصرية عالمية للتعبير والإبداع.
            </p>
          </div>

         {/* الجانب الأيسر: عرض صورة الكاميرات الاحترافية المحدثة */}
          <div className="md:w-1/2 min-h-[300px] w-full relative bg-slate-200">
            <img 
              src="/images/unit1.jpg" 
              alt="أنواع الكاميرات المختلفة للتصوير الفوتوغرافي" 
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* قسم نواتج التعلم المستهدفة */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="text-blue-600">🎯</span> نواتج التعلم المستهدفة (المجال المعرفي والمهاري)
          </h2>
          <p className="text-slate-500 text-sm mb-4">بنهاية دراسة هذا الدرس المطور، ستكون قادراً على وبكفاءة:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 list-disc list-inside">
            <li>التعرف على مفهوم التصوير الفوتوغرافي بدقة وعلمية.</li>
            <li>تتبع التطور التاريخي لآلية التقاط الضوء وصناعة الحساسات الرقمية.</li>
            <li>التمييز بين أنواع التصوير الفوتوغرافي المختلفة بكفاءة.</li>
            <li>تحليل الأهمية السوسيولوجية والاقتصادية للتصوير في العصر الرقمي.</li>
            <li>شرح العلاقة الفيزيائية بين فتحة العدسة وسرعة الغالق وحساسية الضوء.</li>
            <li>التقاط صورة بسيطة ومبتكرة تراعي المعايير الجمالية وتكوين الصورة.</li>
          </ul>
        </div>

        {/* مفهوم وعلم التصوير الفوتوغرافي بالتفصيل */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-blue-900 border-b pb-2 border-slate-100">
            📸 ما هو التصوير الفوتوغرافي؟ (التأصيل العلمي والمفهوم)
          </h3>
          <div className="text-slate-600 text-sm leading-relaxed space-y-4">
            <p>
              كلمة <strong>"فوتوغرافي"</strong> مشتقة من أصل يوناني تعني <strong>"الرسم بالضوء"</strong>. تاريخياً، يعود الأصل اللغوي للمصطلح إلى دمج كلمتين يونانيتين؛ حيث تعني الأولى الضوء والثانية تعني الرسم أو الكتابة، مما يؤدي إلى حبس اللقطة وتوثيقها لتظل كذكرى مجردة من الزمن للاحتفاظ بها كذكرى سعيدة.
            </p>
            <p>
              وهو أداة تعبيرية فريدة تمكن المصور من نقل المشاعر والأفكار وإيصال رسالة أو قصة للمشاهد دون الحاجة إلى استخدام الكلمات، مما يجعله لغة تواصل مرئية عابرة للقارات.
            </p>
          </div>

          {/* محاور أهمية التصوير كروت مميزة */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
              <div className="text-2xl">🌍</div>
              <h4 className="font-bold text-slate-900">التوثيق التاريخي</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                حفظ الأحداث التاريخية، اللحظات العائلية، وتطور المجتمعات عبر الزمن بدقة متناهية لا يمكن للكلمات وصفها.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
              <div className="text-2xl">💼</div>
              <h4 className="font-bold text-slate-900">الأهمية التجارية</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                يعتبر عصب الإعلانات، التسويق الرقمي، والصحافة؛ حيث تساهم الصورة الاحترافية في جذب الانتباه وبناء الهوية البصرية للشركات.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
              <div className="text-2xl">🎨</div>
              <h4 className="font-bold text-slate-900">التعبير الفني</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                منصة لإبراز المهارات والمواهب، وترجمة المشاعر الإنسانية والرؤى الشخصية لصانع العمل في لوحة بصرية مذهلة.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


     
