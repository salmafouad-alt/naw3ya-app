// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "منصة نوعية التعليمية - naw3ya-app",
  description: "منصة تعليمية متطورة لتعلم التصوير الفوتوغرافي ومواقع الويب",
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) { 

  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 text-slate-800 font-sans antialiased min-h-screen flex flex-col">
        {/* شريط التنقل العلوي */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200">
                ن
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                منصة نوعية الرقمية
              </span>
            </div>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <a href="/" className="text-slate-600 hover:text-blue-600 transition-colors">الرئيسية</a>
              <a href="/units" className="text-slate-600 hover:text-blue-600 transition-colors">الوحدات الدراسية</a>
              <a href="/exam" className="text-slate-600 hover:text-blue-600 transition-colors">الاختبار النهائي</a>
              <a href="/about" className="text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full font-semibold hover:bg-indigo-100 transition-colors">عن المنصة</a>
            </nav>
          </div>
        </header>

        {/* محتوى الصفحات */}
        <main className="grow">
          {children}
        </main>

        {/* تذييل الصفحة */}
        <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-center text-sm">
          <div className="max-w-7xl mx-auto px-4">
            <p className="mb-2 text-slate-300 font-medium">مقرر مواقع الويب التعليمية</p>
            <p>© {new Date().getFullYear()} منصة نوعية - جميع الحقوق محفوظة</p>
          </div>
        </footer>
      </body>
    </html>
  );
}