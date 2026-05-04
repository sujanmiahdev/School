"use client";

import React, { useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Status = "present" | "absent" | "late" | "leave" | "nodata" | "holiday";

const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

const COLOR_MAP: Record<Status, string> = {
  present: "bg-green-500 text-white",
  absent: "bg-red-500 text-white",
  late: "bg-yellow-500 text-white",
  leave: "bg-blue-500 text-white",
  nodata: "bg-gray-200 text-gray-700",
  holiday: "bg-gray-400 text-gray-700",
};

const RING_COLORS: Record<Status, string> = {
  present: "#16a34a",
  absent: "#ef4444",
  late: "#f59e0b",
  leave: "#3b82f6",
  nodata: "#d1d5db",
  holiday: "bg-gray-400 text-gray-900",
};

const AttendanceDashboard: React.FC = () => {
  const today = new Date();
  const [year, setYear] = useState<number>(today.getFullYear());
  const [month, setMonth] = useState<number>(today.getMonth());

  const demoStatusMap: Record<number, Status> = {
    1: "present",
    2: "absent",
    3: "present",
    4: "present",
    5: "late",
    6: "leave",
    7: "present",
    8: "present",
    9: "present",
    10: "nodata",
    11: "present",
    12: "absent",
    13: "present",
    14: "present",
    15: "late",
    16: "present",
    17: "present",
    18: "present",
    19: "present",
    20: "leave",
    21: "present",
    22: "present",
    23: "present",
    24: "present",
    25: "present",
    26: "present",
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  const monthName = new Date(year, month, 1).toLocaleString("default", {
    month: "long",
  });

  const totalDays = daysInMonth(year, month);
  const firstWeekday = new Date(year, month, 1).getDay();

  const calendarCells = useMemo(() => {
    const cells: Array<null | { day: number; weekday: number; status: Status }> = [];

    for (let i = 0; i < firstWeekday; i++) cells.push(null);

    for (let d = 1; d <= totalDays; d++) {
      const weekday = new Date(year, month, d).getDay();

      if (weekday === 5 || weekday === 6) {
        cells.push({ day: d, weekday, status: "holiday" });
        continue;
      }

      const status =
        d <= today.getDate() &&
        year === today.getFullYear() &&
        month === today.getMonth()
          ? demoStatusMap[d] ?? "nodata"
          : "nodata";

      cells.push({ day: d, weekday, status });
    }

    return cells;
  }, [year, month, totalDays, firstWeekday, demoStatusMap, today]);

  const counts = useMemo(() => {
    const c: Record<Status, number> = {
      present: 0,
      absent: 0,
      late: 0,
      leave: 0,
      nodata: 0,
      holiday: 0,
    };
    calendarCells.forEach((cell) => {
      if (!cell) return;
      c[cell.status] += 1;
    });
    return c;
  }, [calendarCells]);

  const ringOrder: Status[] = ["present", "absent", "late", "leave", "nodata"];
  const ringSegments = useMemo(() => {
    const total = totalDays - counts.holiday || 1;
    let start = 0;

    return ringOrder.map((key) => {
      const value = counts[key];
      const angle = (value / total) * 360;
      const seg = { key, value, start, angle };
      start += angle;
      return seg;
    });
  }, [counts, totalDays]);

  // Ring smaller (10–15% height reduced)
  const R = 48;
  const CIRC = 2 * Math.PI * R;
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
  const todayDate = today.getDate();

  return (
    <div className="grid gap-5 md:grid-cols-2 w-full">
      
      {/* Attendance Summary */}
      <Card className="rounded-2xl shadow-xl border border-white/10 bg-white/30 dark:bg-slate-900/40 backdrop-blur-md p-3">
        <CardHeader className="text-center pb-1">
          <CardTitle className="text-lg font-bold">Attendance Summary</CardTitle>
          <p className="text-xs text-gray-600 dark:text-gray-300">মাসিক সারসংক্ষেপ</p>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-4">
          
          {/* Ring Chart (smaller) */}
          <div className="relative flex items-center justify-center">
            <svg width={140} height={140} className="block">
              <circle cx="70" cy="70" r={R} strokeWidth="10" stroke="#f8fafc"
                fill="transparent" className="opacity-40" />

              {ringSegments.map((s) => {
                if (s.value === 0) return null;
                const dash = (s.angle / 360) * CIRC;
                const offset = (s.start / 360) * CIRC;

                return (
                  <circle
                    key={s.key}
                    cx="70"
                    cy="70"
                    r={R}
                    strokeWidth="10"
                    fill="transparent"
                    stroke={RING_COLORS[s.key]}
                    strokeDasharray={`${dash} ${CIRC - dash}`}
                    strokeDashoffset={CIRC - offset}
                    strokeLinecap="round"
                    className="hover:opacity-70 cursor-pointer"
                  />
                );
              })}
            </svg>

            <div className="absolute flex flex-col items-center">
              <div className="text-xl font-extrabold text-slate-800 dark:text-slate-100">
                {Math.round((counts.present / (totalDays - counts.holiday)) * 100)}%
              </div>
              <div className="text-[10px] text-gray-600 dark:text-gray-300">Present %</div>
            </div>
          </div>

          {/* Legend smaller */}
          <div className="grid grid-cols-2 gap-2 w-full">
            {ringOrder.map((status) => (
              <div key={status}
                className="flex items-center gap-2 p-2 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-white/20 shadow-sm">
                <span className={`w-3 h-3 rounded-sm block ${COLOR_MAP[status]}`}></span>
                <div>
                  <p className="text-[10px] text-gray-600 capitalize">{status}</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{counts[status]}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Calendar */}
      <Card className="rounded-2xl shadow-xl border border-white/10 bg-white/20 dark:bg-slate-900/40 backdrop-blur-md p-3">
        <CardHeader className="flex items-center justify-between pb-1">
          <button onClick={prevMonth} className="p-1.5 rounded-md hover:bg-white/10">
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="text-center">
            <CardTitle className="text-base font-bold">{monthName} {year}</CardTitle>
            <p className="text-xs text-gray-600 dark:text-gray-300">Monthly Attendance</p>
          </div>

          <button onClick={nextMonth} className="p-1.5 rounded-md hover:bg-white/10">
            <ChevronRight className="w-4 h-4" />
          </button>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-7 text-center font-semibold text-gray-600 mb-2 text-xs">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d}>{d}</span>)}
          </div>

          {/* Calendar cells smaller */}
          <div className="grid grid-cols-7 gap-1.5 mb-2">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={idx} className="h-8 rounded-md" />;

              const isToday = isCurrentMonth && cell.day === todayDate;

              return (
                <div
                  key={idx}
                  className={cn(
                    "h-8 flex items-center justify-center rounded-md text-xs font-semibold relative transition-all",
                    COLOR_MAP[cell.status]
                  )}
                >
                  {isToday && (
                    <span
                      className="absolute inset-0 rounded-full pointer-events-none"
                      style={{ border: "2px solid #3b82f6", boxShadow: "0 0 6px #3b82f6" }}
                    />
                  )}

                  <span className={cn(isToday ? "z-10 font-bold" : "z-10")}>{cell.day}</span>
                </div>
              );
            })}
          </div>

          {/* Legend smaller */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] mt-1">
            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-sm"></span> Present</div>
            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded-sm"></span> Absent</div>
            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-500 rounded-sm"></span> Late</div>
            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-500 rounded-sm"></span> Leave</div>
            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-300 rounded-sm"></span> No data</div>
            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-500 rounded-sm"></span> Holiday</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendanceDashboard;
