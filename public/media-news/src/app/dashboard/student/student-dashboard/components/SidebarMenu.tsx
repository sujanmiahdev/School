"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";




import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Calendar,
  ClipboardList,
  FileText,
  Bell,
  Wallet,
  MessageCircle,
  PieChart,
  ChevronDown,
  ChevronLeft,
  GraduationCap,
  Layers,
} from "lucide-react";

type MenuItem = {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
  badge?: string | number;
};

const MENU: MenuItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard/student/student-dashboard", icon: <Home size={16} /> },
  { id: "attendance", label: "Attendance", href: "dashboard/student/attendance", icon: <GraduationCap size={16} /> },
  { id: "timetable", label: "Routine & Timetable", href: "/student/timetable", icon: <Calendar size={16} /> },
{
  id: "assignment",
  label: "Assignment",
  href: "/dashboard/student/student-dashboard/assignment",
  icon: <ClipboardList size={16} />,
},

  { id: "exams", label: "Exam Management", href: "/student/exams", icon: <FileText size={16} /> },
  { id: "library", label: "Library Access", href: "/student/library", icon: <BookOpen size={16} /> },
  { id: "fees", label: "Fees & Payment", href: "/student/fees", icon: <Wallet size={16} /> },
  { id: "notices", label: "Notices & Events", href: "/student/notices", icon: <Bell size={16} /> },
  { id: "messages", label: "Messaging", href: "/student/messages", icon: <MessageCircle size={16} /> },
  { id: "academic", label: "Academic", href: "/student/advanced", icon: <PieChart size={16} /> },
];

export default function StudentSidebar({ collapsedFromParent = false }: { collapsedFromParent?: boolean }) {
  const pathname = usePathname() || "/";
  const [collapsed, setCollapsed] = useState<boolean>(collapsedFromParent);
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const map: Record<string, boolean> = {};
    MENU.forEach((m) => {
      if (m.children) {
        m.children.forEach((c) => {
          if (c.href && pathname.startsWith(c.href)) map[m.id] = true;
        });
      }
      if (m.href && pathname.startsWith(m.href)) map[m.id] = true;
    });
    setOpenMap(map);
  }, [pathname]);

  const toggleOpen = (id: string) => setOpenMap((s) => ({ ...s, [id]: !s[id] }));

  const renderedMenu = useMemo(() => {
    return MENU.map((item) => {
      const isActive = item.href && (pathname === item.href || pathname.startsWith(item.href));
      const hasChildren = item.children && item.children.length > 0;

      return (
        <li key={item.id} className="relative group">
          <div
            className={`flex items-center justify-between px-3 py-2 rounded-md transition-colors cursor-pointer ${
              isActive ? "bg-slate-100 dark:bg-slate-800" : "hover:bg-slate-50 dark:hover:bg-slate-900"
            }`}
          >
            <div className="flex items-center gap-3">
              {/* Icon */}
              <div className="flex items-center justify-center w-6 h-6 text-slate-600 dark:text-slate-300">
                {item.icon}
              </div>

              {/* Label for expanded */}
              {!collapsed && (
                <div className="flex items-center gap-2">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`text-sm font-medium ${
                        isActive ? "text-sky-600" : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {item.label}
                    </span>
                  )}
                  {item.badge && (
                    <span className="ml-1 inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold bg-rose-100 text-rose-700">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Submenu toggle */}
            {hasChildren && !collapsed && (
              <button
                onClick={() => toggleOpen(item.id)}
                className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
              >
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${openMap[item.id] ? "rotate-180" : ""}`}
                />
              </button>
            )}
          </div>

          {/* Tooltip for collapsed */}
          {collapsed && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap rounded bg-slate-900 text-white text-xs px-3 py-1 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
              {item.label}
            </div>
          )}

          {/* Submenu expanded */}
          {hasChildren && openMap[item.id] && !collapsed && (
            <ul className="mt-0.5 ml-8 space-y-0.5">
              {item.children!.map((c) => {
                const childActive = c.href && (pathname === c.href || pathname.startsWith(c.href));
                return (
                  <li key={c.id}>
                    <Link
                      href={c.href || "#"}
                      className={`block px-3 py-2 rounded-md text-sm ${
                        childActive
                          ? "bg-slate-100 dark:bg-slate-800 text-sky-600"
                          : "hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {c.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      );
    });
  }, [collapsed, pathname, openMap]);

  return (
    <aside
      className={`h-screen sticky top-0 z-20 ${
        collapsed ? "w-20" : "w-64"
      } transition-all duration-300`}
    >
      <div className="flex h-full flex-col bg-white dark:bg-slate-900 rounded-2xl pt-2 pb-3 px-3 shadow-md border border-slate-100 dark:border-slate-800">
        {/* Logo & Header */}
        <div className="flex items-center justify-between px-1 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br text-white font-bold">
              <Image src="/image/kbmhs-logo.png" alt="logo" width={36} height={36} className="rounded" />
            </div>
            {!collapsed && (
              <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Student Panel</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Quick access to your tools</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed((s) => !s)}
            className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {collapsed ? <ChevronLeft size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto pr-1">
          <ul className="space-y-0.5">{renderedMenu}</ul>
        </nav>

        {/* Settings */}
        {!collapsed && (
          <div className="mt-0.5 px-1">
            <Link
              href="/student/settings"
              className="flex items-center gap-1 px-3 py-1 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Layers size={12} />
              <span className="text-sm text-slate-700 dark:text-slate-200">Settings</span>
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
