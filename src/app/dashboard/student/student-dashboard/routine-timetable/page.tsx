
"use client";

import { useState } from "react";
import SidebarMenu from "../components/SidebarMenu";
import ClassRoutine from "./components/ClassRoutine";

export default function AttendancePage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <SidebarMenu />

      <div className="flex-1 p-4">
        <ClassRoutine/>
      </div>
    </div>
  );
}