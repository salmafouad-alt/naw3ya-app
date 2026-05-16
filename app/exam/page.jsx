// الجزء الأول: مصفوفة الأسئلة كاملة (20 سؤال)
"use client";
import React, { useState } from 'react';

const questions = [
  {
    id: 1,
    q: "ما هو العنصر الأساسي المتحكم في دخول الضوء للكاميرا؟",
    options: ["فتحة العدسة", "شاشة العرض", "حامل الكاميرا"],
    correct: 0
  },
  {
    id: 2,
    q: "أي من اللغات التالية تستخدم لبناء الهيكل الأساسي لصفحة الويب؟",
    options: ["CSS", "HTML", "Python"],
    correct: 1
  },
  {
    id: 3,
    q: "وحدة قياس دقة الصور الرقمية هي:",
    options: ["الميغابكسل", "الجرام", "السنتيمتر"],
    correct: 0
  },
  {
    id: 4,
    q: "خاصية CSS المسؤولة عن تغيير لون خلفية العناصر هي:",
    options: ["color", "background-color", "font-size"],
    correct: 1
  },
  {
    id: 5,
    q: "أفضل وقت للتصوير في الخلاء باستخدام الضوء الطبيعي يسمى:",
    options: ["الساعة الذهبية", "منتصف الظهيرة", "الليل الدامس"],
    correct: 0
  },
  {
    id: 6,
    q: "الوسم الصحيح لإدراج صورة في صفحة HTML هو:",
    options: ["<p>", "<img>", "<a>"],
    correct: 1
  },
  {
    id: 7,
    q: "لتنسيق موقع ويب وجعله متجاوباً مع الهواتف الذكية نستخدم:",
    options: ["قواعد البيانات", "التصميم المتجاوب (Responsive)", "الملفات النصية فقط"],
    correct: 1
  },
  {
    id: 8,
    q: "عند المقارنة بين التصوير في مكان مضيء ومكان مظلم، فإن الإضاءة الجيدة تؤدي إلى:",
    options: [
      "زيادة نسبة التشويش (Noise) في خلفية اللقطة",
      "جعل تفاصيل الصورة واضحة ومشرقة ومريحة للعين البصرية",
      "تغيير ألوان العناصر الأساسية إلى اللون الأبيض والأسود تلقائياً"
    ],
    correct: 1
  },
  {
    id: 9,
    q: "ما هي وظيفة وسم <a> في لغة HTML؟",
    options: ["إنشاء رابط تشعبي", "تغيير حجم الخط", "إضافة عنوان رئيسي"],
    correct: 0
  },
  {
    id: 10,
    q: "الزاوية المنخفضة في التصوير الفوتوغرافي تُظهر الهدف بشكل:",
    options: ["قوي وضخم", "صغير وضعيف", "مائل وغير واضح"],
    correct: 0
  },
  {
    id: 11,
    q: "ما هو الجزء الداخلي في الكاميرا المسؤول عن تحويل أشعة الضوء إلى نبضات إلكترونية رقمية؟",
    options: ["شاشة الكاميرا الخارجية", "المستشعر الرقمي (Sensor)", "بطارية الكاميرا"],
    correct: 1
  },
  {
    id: 12,
    q: "القاعدة الإبداعية التي تقسم الكادر لـ 9 مستطيلات متساوية ويوضع الهدف عند تقاطع خطوطها هي:",
    options: ["التأطير الطبيعي", "قاعدة الأثلاث (Rule of Thirds)", "التناظر الهندسي"],
    correct: 1
  },
  {
    id: 13,
    q: "أي خطوة تعديل رقمي نستخدمها لجعل ألوان الصورة حقيقية والتخلص من الاصفرار الناتج عن اللمبات؟",
    options: ["توازن اللون الأبيض (White Balance)", "قص أطراف الصورة (Crop)", "زيادة التشويش"],
    correct: 0
  },
  {
    id: 14,
    q: "استخدام الخطوط الطبيعية كـ (طريق أو سور) لتقود عين المشاهد نحو بطل الصورة يسمى بـ:",
    options: ["الخطوط القيادية (Leading Lines)", "التأطير داخل الكادر", "التماثل البصري"],
    correct: 0
  },
  {
    id: 15,
    q: "ما هي زاوية التصوير التي يتم التقاطها من أعلى لأسفل لإعطاء نظرة شمولية واسعة للمكان؟",
    options: ["زاوية مستوى العين", "زاوية عين النملة", "زاوية عين الطائر (High Angle)"],
    correct: 2
  },
  {
    id: 16,
    q: "أي من صيغ الصور التالية تحفظ البيانات كاملة وخام بدون أي ضغط وتمنح حرية تعديل خارقة؟",
    options: ["صيغة RAW", "صيغة JPEG", "صيغة GIF"],
    correct: 0
  },
  {
    id: 17,
    q: "تُفضل صيغة PNG في تصميم مواقع الإنترنت والتطبيقات لأنها تدعم تكنولوجيا:",
    options: ["الخلفيات الشفافة للشعارات", "المساحات الضخمة جداً", "الأفلام المتحركة ثلاثية الأبعاد"],
    correct: 0
  },
  {
    id: 18,
    q: "إمالة الكاميرا عمداً لتصوير لقطات سريعة لخلق شعور بالتوتر أو الحركة السريعة تُسمى بـ:",
    options: ["الزاوية المائلة (Dutch Angle)", "الزاوية الأفقية المستقيمة", "المنظور الطبيعي"],
    correct: 0
  },
  {
    id: 19,
    q: "أي من مكونات الكاميرا الميكانيكية تتحكم في زمن وسرعة دخول الضوء (بالأجزاء من الثانية)؟",
    options: ["حزام الكاميرا الجلد الكلاسيكي", "ستارة الغالق (Shutter)", "منظور العين البصرية"],
    correct: 1
  },
  {
    id: 20,
    q: "صيغة الصور الأكثر انتشاراً عالمياً والتي تتميز بحجم ملف مضغوط وخفيف مناسب للنشر على الويب هي:",
    options: ["صيغة RAW المعقدة", "صيغة PSD المفتوحة", "صيغة JPEG العالمية"],
    correct: 2
  }
];
// الجزء الثاني: دالة التشغيل الكرتونية والواجهة الرسومية للموقع
export default function ExamPage() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleSelect = (qId, optionIdx) => {
    setAnswers({ ...answers, [qId]: optionIdx });
  };

  const handleCalculate = () => {
    let currentScore = 0;
    questions.forEach((item) => {
      if (answers[item.id] === item.correct) {
        currentScore++;
      }
    });
    setScore(currentScore);
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen" dir="rtl">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-8">🎯 الاختبار النهائي الشامل للمنصة (20 سؤال)</h1>
        
        <div className="space-y-6">
          {questions.map((item, index) => (
            <div key={item.id} className="p-4 rounded-xl bg-slate-50 border border-slate-150">
              <p className="font-semibold text-slate-800 mb-3">{index + 1}. {item.q}</p>
              <div className="space-y-2">
                {item.options.map((opt, idx) => (
                  <label key={idx} className="flex items-center gap-3 p-2 bg-white rounded-lg border border-slate-200 hover:bg-blue-50/50 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name={`q-${item.id}`}
                      checked={answers[item.id] === idx}
                      onChange={() => handleSelect(item.id, idx)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleCalculate}
          disabled={Object.keys(answers).length < questions.length}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors text-center block disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {Object.keys(answers).length < questions.length 
            ? `برجاء الإجابة على جميع الأسئلة (${Object.keys(answers).length} من 20)`
            : "عرض النتيجة النهائية للاختبار"}
        </button>

        {score !== null && (
          <div className="mt-6 p-5 bg-green-50 border border-green-200 text-green-800 text-center rounded-xl font-bold text-lg animate-bounce">
            🎉 مبروك! نتيجتك النهائية هي: {score} من {questions.length} 
            <span className="block text-sm text-green-600 font-normal mt-1">
              {score >= 15 ? "ممتاز جداً! لقد اجتزت منهج تكنولوجيا التصوير بجدارة واستحقاق." : "جيد جداً، يمكنك مراجعة الدروس للحصول على الدرجة النهائية."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}