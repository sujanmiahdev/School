"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SubjectResult = {
  subject: string;
  mark: number;
  total: number;
  classTop: number; // class er top mark for this subject
};

interface RecentResultCardProps {
  results: SubjectResult[];
}

// Simple GPA calculation (Bangladesh school style)
const calculateGPA = (mark: number, total: number) => {
  const percentage = (mark / total) * 100;
  if (percentage >= 80) return 5.0;
  if (percentage >= 70) return 4.0;
  if (percentage >= 60) return 3.5;
  if (percentage >= 50) return 3.0;
  if (percentage >= 40) return 2.0;
  return 0.0;
};

const RecentResultCard: React.FC<RecentResultCardProps> = ({ results }) => {
  const totalMarks = results.reduce((acc, r) => acc + r.total, 0);
  const studentTotal = results.reduce((acc, r) => acc + r.mark, 0);
  const classTotalTop = results.reduce((acc, r) => acc + r.classTop, 0);

  return (
    <Card className="rounded-2xl shadow-xl border border-white/10 bg-white/30 dark:bg-slate-900/40 backdrop-blur-md hover:scale-[1.01] transition-transform duration-300 w-full max-w-3xl mx-auto">
      <CardHeader className="text-center pb-1">
        <CardTitle className="text-xl font-bold">Recent Results</CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-300">সর্বশেষ পরীক্ষার ফলাফল</p>
      </CardHeader>

      <CardContent className="flex flex-col gap-2">
        {/* Table Header */}
        <div className="grid grid-cols-6 gap-2 font-semibold text-sm text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-800 p-2 rounded-md">
          <span>#</span>
          <span>Subject</span>
          <span>Total</span>
          <span>Class Top</span>
          <span>Mark</span>
          <span>GPA</span>
        </div>

        {/* Table Rows */}
        {results.map((res, idx) => {
          const gpa = calculateGPA(res.mark, res.total);
          return (
            <div
              key={idx}
              className={cn(
                "grid grid-cols-6 gap-2 items-center p-2 rounded-md border border-white/10 hover:bg-white/20 dark:hover:bg-slate-800/50 transition-colors",
                res.mark === res.classTop ? "bg-green-100 dark:bg-green-900/40" : ""
              )}
            >
              <span>{idx + 1}</span>
              <span>{res.subject}</span>
              <span>{res.total}</span>
              <span>{res.classTop}</span>
              <span>{res.mark}</span>
              <span>{gpa.toFixed(1)}</span>
            </div>
          );
        })}

        {/* Total */}
        <div className="flex justify-between items-center mt-3 p-3 font-bold bg-white/60 dark:bg-slate-800/60 rounded-xl border border-white/20">
          <span>Total</span>
          <span>
            {studentTotal} / {totalMarks} 
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentResultCard;
