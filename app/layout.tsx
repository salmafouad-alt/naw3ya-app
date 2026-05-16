import type { Metadata } from "next";
import "./globals.css";
import NavLinksClient from "./NavLinksClient"; 

export const metadata: Metadata = {
  title: "منصة نوعية التعليمية - naw3ya-app",
  description: "منصة تعليمية متطورة لتعلم التصوير الفوتوغرافي ومواقع الويب",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) { 
  return (
    <html lang="ar" dir="rtl">
      <body className="text-slate-100 font-sans antialiased min-h-screen flex flex-col relative">
        
        {/* 🌌 حاوية الخلفية المتكاملة مع الامتداد المكتشف */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-950">
          <img 
            src="/images/home-bg.jpg.jpg" 
            alt="خلفية المنصة الرئيسية" 
            className="w-full h-full object-cover opacity-30 filter blur-[1px] scale-102"
          />
          {/* طبقة تدرج مظلمة ناعمة لضمان راحة العين وقراءة النصوص الذهبية والبيضاء */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950" />
        </div>
        
        {/* شريط التنقل العلوي الفخم */}
        <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between flex-row-reverse">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black text-lg shadow-md">
                📸
              </div>
              <span className="font-black text-base md:text-lg bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent hidden sm:block">
                منصة نوعية الرقمية
              </span>
            </div>
            <NavLinksClient />
          </div>
        </header>

        {/* محتوى الصفحات التفاعلي */}
        <main className="grow relative z-10">
          {children}
        </main>

        {/* تذييل الصفحة الأنيق */}
        <footer className="bg-slate-900/60 text-slate-400 py-8 border-t border-white/5 text-center text-sm relative z-10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4">
            <p className="mb-2 text-slate-300 font-medium">مقرر مواقع الويب التعليمية</p>
            <p>© {new Date().getFullYear()} منصة نوعية - جميع الحقوق محفوظة</p>
          </div>
        </footer>

      </body>
    </html>
  );
}