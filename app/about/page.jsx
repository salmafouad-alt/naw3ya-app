export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-6 border-b pb-2">عن المقرر</h2>
      <div className="space-y-4 text-lg">
        <p><strong>اسم المقرر:</strong> مواقع الويب التعليمية</p>
        <p><strong>الجهة:</strong> جامعة عين شمس - كلية التربية النوعية</p>
        <p><strong>إعداد الطالبة:</strong> سلمى فؤاد أحمد</p>
        <div className="bg-blue-50 p-6 rounded-lg mt-8">
          <h3 className="font-bold mb-2">تحت إشراف:</h3>
          <ul className="list-disc list-inside">
            <li>د/ أمل حسان</li>
            <li>د/ محمد عادل</li>
          </ul>
        </div>
      </div>
    </div>
  );
}