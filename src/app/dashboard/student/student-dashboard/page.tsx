"use client";

import React from "react";
import SidebarMenu from "./components/SidebarMenu";
import AttendanceSummary from "./components/AttendanceSummary";
import RecentResultCard from "./components/RecentResultCard"
import NoticeBoard from "@/components/NoticeBoard";
import PendingAssignments, { Assignment } from "./components/PendingAssignments";
import CalendarCard from "@/components/CalendarCard";







const demoResults = [
  { subject: "Bangla 1st Paper", mark: 78, total: 100, classTop: 90 },
  { subject: "Bangla 2nd Paper", mark: 82, total: 100, classTop: 85 },
  { subject: "English 1st Paper", mark: 85, total: 100, classTop: 88 },
  { subject: "English 2nd Paper", mark: 79, total: 100, classTop: 90 },
];

 const notices = [
    { id: 1, title: "২০২৫-২০২৬ শিক্ষাবর্ষে একাদশ শ্রেণীতে ভর্তি বিজ্ঞপ্তি", link: "#", date: "20 May 2025" },
    { id: 2, title: "শোক বার্তা: মাইলস্টোন স্কুল এন্ড কলেজ", link: "#", date: "18 May 2025" },
    { id: 3, title: "ঈদুল আযহা উপলক্ষ্যে সভাপতি মহোদয়ের শুভেচ্ছা বার্তা", link: "#", date: "15 May 2025" },
    { id: 4, title: "আর্থিক সহায়তা সংক্রান্ত বিজ্ঞপ্তি (2025-05-20)", link: "#", date: "10 May 2025" },
    { id: 5, title: "প্রতারক চক্র হতে জরুরী সতর্কীকরণ বিজ্ঞপ্তি", link: "#", date: "5 May 2025" },
  ];
  const demoAssignments: Assignment[] = [
  {
    id: 1,
    subject: "Mathematics",
    title: "Chapter 4 – Algebra Practice",
    dueDate: "2025-12-02",
    status: "pending",  // must be exactly "pending" / "late" / "submitted"
  },
  {
    id: 2,
    subject: "English",
    title: "Paragraph Writing",
    dueDate: "2025-12-03",
    status: "pending",
  },
  {
    id: 3,
    subject: "Bangla",
    title: "Poem Memorization",
    dueDate: "2025-12-01",
    status: "late",
  },
  
];




const StudentDashboardPage: React.FC = () => {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Sidebar (Left) */}
      <SidebarMenu />

      {/* Main Content (Right) */}
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl text-center font-bold text-slate-800 dark:text-slate-100 mb-4">
          Student Dashboard
        </h1>

        {/* Attendance Component */}
        <AttendanceSummary />

       <div className="grid grid-cols-1 md:grid-cols-3 gap-2 w-full mt-3">

  {/* Left side: Recent Result (2 columns) */}
  <div className="md:col-span-2">
    <div className="p-1">
      <RecentResultCard results={demoResults} />
    </div>
  </div>

  {/* Right side: Notice Board (1 column) */}
  <div className="w-full">
    <NoticeBoard notices={notices} speed={1} />
  </div>

</div>

{/* pending Assignment & calender */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 items-stretch">
  {/* Left Column: PendingAssignments */}
  <div className="flex flex-col rounded-2xl shadow-xl border border-white/10 bg-white/30 dark:bg-slate-900/40 backdrop-blur-md hover:scale-[1.01] transition-transform duration-300 p-4">
    <PendingAssignments assignments={demoAssignments} />
  </div>

  {/* Right Column: CalendarCard */}
  <div className="flex flex-col rounded-2xl shadow-xl border border-white/10 bg-white/30 dark:bg-slate-900/40 backdrop-blur-md hover:scale-[1.01] transition-transform duration-300 p-4">
    <div className="flex-1">
      <CalendarCard />
    </div>
  </div>
</div>

{/* Message Teacher */}






   
      </main>

    </div>
  );
};

export default StudentDashboardPage;
