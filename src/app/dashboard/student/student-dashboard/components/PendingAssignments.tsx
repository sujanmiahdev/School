"use client";
import React from "react";

export interface Assignment {
  id: number;
  subject: string;
  title: string;
  dueDate: string;
  status: "pending" | "submitted" | "late";
}

interface PendingAssignmentsProps {
  assignments: Assignment[];
}

// Subject icon & color map
const SUBJECT_MAP: Record<string, { icon: string; color: string }> = {
  Mathematics: { icon: "📘", color: "text-blue-600 dark:text-blue-400" },
  Science: { icon: "🧪", color: "text-green-600 dark:text-green-400" },
  English: { icon: "📚", color: "text-purple-600 dark:text-purple-400" },
  Bangla: { icon: "📝", color: "text-red-600 dark:text-red-400" },
  Geography: { icon: "🌏", color: "text-teal-600 dark:text-teal-400" },
  Accounting: { icon: "🧮", color: "text-orange-600 dark:text-orange-400" },
};

const PendingAssignments: React.FC<PendingAssignmentsProps> = ({ assignments }) => {
  return (
    <div
      className="
        bg-white/40 dark:bg-slate-900/40 
        backdrop-blur-lg 
        border border-white/20 
        shadow-xl rounded-2xl p-4 
        max-h-96 overflow-y-auto 
        scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700
      "
    >
      <h2 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4 text-center">
        Pending Assignments
      </h2>

      {assignments.length === 0 ? (
        <p className="text-slate-600 dark:text-slate-300 text-sm">
          🎉 You have no pending assignments!
        </p>
      ) : (
        <ul className="space-y-4">
          {assignments.map((item) => {
            const subject = SUBJECT_MAP[item.subject] || { icon: "📘", color: "text-slate-600" };
            return (
              <li
                key={item.id}
                className="
                  p-4 rounded-xl 
                  bg-white/50 dark:bg-slate-800/50 
                  border border-slate-200/40 dark:border-slate-700/40 
                  hover:bg-white/70 dark:hover:bg-slate-800/70 
                  transition duration-200
                "
              >
                <div className="flex justify-between items-center">
                  <div>
                    {/* Subject on top */}
                    <p className={`text-sm font-semibold flex items-center gap-2 ${subject.color}`}>
                      {subject.icon} {item.subject}
                    </p>

                    {/* Assignment title below */}
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mt-1">
                      {item.title}
                    </h3>
                  </div>

                  {/* Status badge */}
                  <span
                    className={`
                      px-3 py-1 text-xs font-semibold rounded-full shadow-sm
                      ${item.status === "pending" && "bg-yellow-100 text-yellow-800"}
                      ${item.status === "late" && "bg-red-100 text-red-700"}
                      ${item.status === "submitted" && "bg-green-100 text-green-700"}
                    `}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Due date */}
                <p className="text-sm mt-3 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                  Due: {item.dueDate}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default PendingAssignments;
