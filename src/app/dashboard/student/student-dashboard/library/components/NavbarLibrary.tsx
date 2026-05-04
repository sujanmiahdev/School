"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Clock, Star, Download, Library, GraduationCap } from "lucide-react";

const features = [

    {
    title: "All Books",
    desc: "লাইব্রেরির সব বই",
    icon: <Library />,
    href: "/dashboard/student/student-dashboard/library/allbook",
  },
  {
    title: "Academic Books",
    desc: "একাডেমিক পাঠ্যবই",
    icon: <GraduationCap />,
    href: "/dashboard/student/student-dashboard/library/academicbook",
  },

  {
    title: "New Arrivals",
    desc: "নতুন যোগ হওয়া বই দেখুন",
    icon: <BookOpen />,
    href: "/dashboard/student/student-dashboard/library/newarrivalsbook",
  },
  {
    title: "Popular Books",
    desc: "সবচেয়ে বেশি পড়া বই",
    icon: <Star />,
    href: "/dashboard/student/student-dashboard/library/popularbook",
  },
  {
    title: "Issued Books",
    desc: "ইস্যু করা বই ও রিটার্ন তারিখ",
    icon: <Clock />,
    href: "/dashboard/student/student-dashboard/library/issuedbook",
  },
  
  {
    title: "E-Books",
    desc: "PDF / ডিজিটাল বই পড়ুন",
    icon: <Download />,
    href: "/dashboard/student/student-dashboard/library/e-book",
  },

];

export default function FeatureGrid() {
  const pathname = usePathname();

  return (
   <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-2">
  {features.map((item) => {
    const isActive = pathname === item.href;

    return (
      <Link key={item.title} href={item.href}>
        <div
          className={`p-4 rounded-xl shadow-sm transition cursor-pointer text-center
          ${
            isActive
              ? "bg-blue-600 text-white"
              : "bg-white hover:bg-blue-50 text-slate-800"
          }`}
        >
          <div className="flex justify-center mb-2 text-lg">
            {item.icon}
          </div>
          <h3 className="text-sm font-semibold leading-tight">
            {item.title}
          </h3>
          <p className="text-xs opacity-75">
            {item.desc}
          </p>
        </div>
      </Link>
    );
  })}
</div>

  );
}
