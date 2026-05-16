// app/NavLinksClient.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinksClient() {
  const pathname = usePathname();

  // ترتيب المصفوفة يقرأ من اليمين للشمال بشكل طبيعي
  const links = [
    { name: "الرئيسية", href: "/" },
    { name: "عن المنصة", href: "/about" },
    { name: "الوحدات الدراسية", href: "/units" },
    { name: "الاختبار النهائي", href: "/exam" },
  ];

  return (
    // شيلنا flex-row-reverse وخليناها flex-row عشان الترتيب يبدأ من اليمين
    <nav className="flex items-center gap-1 sm:gap-4 text-sm md:text-base font-bold flex-row">
      {links.map((link) => {
        const isActive = pathname === link.href;
        
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-xl transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/20 scale-105"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}