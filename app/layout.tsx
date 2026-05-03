import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <nav className="bg-white border-b border-slate-200 p-4 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-800">كلية التربية النوعية</h1>
            <div className="flex gap-6 font-medium">
              <Link href="/" className="hover:text-blue-600">الرئيسية</Link>
               <Link href="/about" className="hover:text-blue-600">عن المقرر</Link>
              <Link href="/units" className="hover:text-blue-600">الوحدات</Link>
              <Link href="/exam" className="hover:text-blue-600">الاختبار</Link>
             
            </div>
          </div>
        </nav>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-slate-900 text-white p-8 mt-12 text-center">
          <p>تحت إشراف د/ أمل حسان & د/ محمد عادل</p>
        </footer>
      </body>
    </html>
  );
}