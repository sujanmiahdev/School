"use client";

import { useState } from "react";
import SidebarMenu from "../../components/SidebarMenu";
import NavbarMenu from "../components/NavbarLibrary";
import AllBook from "./components/AllBook";

export default function AllBookPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      {/* Sidebar */}
      <SidebarMenu />

      {/* Main content */}
      <div className="flex-1 p-1 flex flex-col gap-1">
        {/* Navbar on top */}
        <NavbarMenu />

        {/* AllBook component just below Navbar */}
        <AllBook />
      </div>
    </div>
  );
}
