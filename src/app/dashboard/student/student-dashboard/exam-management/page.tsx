"use client";

import { useState } from "react";
import SidebarMenu from "../components/SidebarMenu";
import ExamRoutine from "./components/ExamRoutine"

export default function ExamManagementPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <SidebarMenu />

      <div className="flex-1 p-4">
        <ExamRoutine/>
      </div>
    </div>
  );
}