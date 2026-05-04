
"use client";

import React from "react";

interface Period {
  subject: string;
  teacher: string;
}

interface DayRoutine {
  day: string;
  periods: (Period | "Tiffin")[];
}

// Subject-wise color mapping
const subjectColors: Record<string, string> = {
  Math: "bg-blue-200 text-blue-900",
  English: "bg-green-200 text-green-900",
  Bangla: "bg-red-200 text-red-900",
  Science: "bg-purple-200 text-purple-900",
  ICT: "bg-yellow-200 text-yellow-900",
  Social: "bg-pink-200 text-pink-900",
  Arts: "bg-orange-200 text-orange-900",
  PE: "bg-teal-200 text-teal-900",
  Tiffin: "bg-yellow-300 text-gray-800 font-semibold",
};

const routineData: DayRoutine[] = [
  {
    day: "Sunday",
    periods: [
      { subject: "Math", teacher: "Mr. Karim" },
      { subject: "English", teacher: "Ms. Anika" },
      { subject: "Bangla", teacher: "Mr. Rahim" },
      { subject: "Science", teacher: "Ms. Salma" },
      "Tiffin",
      { subject: "ICT", teacher: "Mr. Rashed" },
      { subject: "Social", teacher: "Ms. Laila" },
      { subject: "Arts", teacher: "Mr. Zaman" },
    ],
  },
  {
    day: "Monday",
    periods: [
      { subject: "English", teacher: "Ms. Anika" },
      { subject: "Math", teacher: "Mr. Karim" },
      { subject: "Science", teacher: "Ms. Salma" },
      { subject: "Bangla", teacher: "Mr. Rahim" },
      "Tiffin",
      { subject: "Arts", teacher: "Mr. Zaman" },
      { subject: "Social", teacher: "Ms. Laila" },
      { subject: "ICT", teacher: "Mr. Rashed" },
    ],
  },
  {
    day: "Tuesday",
    periods: [
      { subject: "Bangla", teacher: "Mr. Rahim" },
      { subject: "Science", teacher: "Ms. Salma" },
      { subject: "Math", teacher: "Mr. Karim" },
      { subject: "English", teacher: "Ms. Anika" },
      "Tiffin",
      { subject: "Social", teacher: "Ms. Laila" },
      { subject: "Arts", teacher: "Mr. Zaman" },
      { subject: "ICT", teacher: "Mr. Rashed" },
    ],
  },
  {
    day: "Wednesday",
    periods: [
      { subject: "Science", teacher: "Ms. Salma" },
      { subject: "Bangla", teacher: "Mr. Rahim" },
      { subject: "English", teacher: "Ms. Anika" },
      { subject: "Math", teacher: "Mr. Karim" },
      "Tiffin",
      { subject: "ICT", teacher: "Mr. Rashed" },
      { subject: "Social", teacher: "Ms. Laila" },
      { subject: "Arts", teacher: "Mr. Zaman" },
    ],
  },
  {
    day: "Thursday",
    periods: [
      { subject: "Math", teacher: "Mr. Karim" },
      { subject: "English", teacher: "Ms. Anika" },
      { subject: "Science", teacher: "Ms. Salma" },
      { subject: "Bangla", teacher: "Mr. Rahim" },
      "Tiffin",
      { subject: "Arts", teacher: "Mr. Zaman" },
      { subject: "ICT", teacher: "Mr. Rashed" },
      { subject: "Social", teacher: "Ms. Laila" },
    ],
  },
];

const periodTimes = [
  "10:00–10:50",
  "10:50–11:40",
  "11:40–12:30",
  "12:30–13:20",
  "10:50–11:30", // Tiffin
  "13:30–14:20",
  "14:20–15:10",
  "15:10–16:00",
];

export default function ClassRoutine() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-2 text-center">
        Kumolli Bacchu Mia Model High School
      </h1>
      <p className="text-center mb-6 text-gray-600">
        Class Routine (Sunday → Thursday) | Time: 10:00 AM → 4:00 PM | Tiffin Break after 4th period
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse rounded-lg shadow-lg overflow-hidden text-center">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3 border">Day</th>
              {periodTimes.map((time, idx) => (
                <th key={idx} className="p-3 border">
                  <div className="font-semibold">{idx !== 4 ? `Period ${idx + 1}` : "Tiffin"}</div>
                  <div className="text-xs mt-1">{time}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {routineData.map((day) => (
              <tr key={day.day} className="even:bg-blue-50 odd:bg-blue-100 hover:bg-blue-200 transition">
                <td className="p-3 font-semibold border">{day.day}</td>
                {day.periods.map((p, idx) =>
                  p === "Tiffin" ? (
                    <td key={idx} className={`p-3 border ${subjectColors["Tiffin"]}`}>
                      Tiffin Break
                    </td>
                  ) : (
                    <td key={idx} className={`p-3 border ${subjectColors[p.subject]}`}>
                      <div className="font-semibold">{p.subject}</div>
                      <div className="text-sm">{p.teacher}</div>
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
