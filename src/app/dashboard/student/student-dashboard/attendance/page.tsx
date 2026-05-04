"use client";

import { useState } from "react";
import SidebarMenu from "../components/SidebarMenu";
import AttendanceSummary from "../components/AttendanceSummary";

export default function AttendancePage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <SidebarMenu />

      <div className="flex-1 p-4">
        <AttendanceSummary/>
      </div>
    </div>
  );
}
