"use client";

import { useState } from "react";
import SidebarMenu from "../../components/SidebarMenu";
import NavbarMenu from "../components/NavbarLibrary"
import PopularBook from "./components/PopularBook";




export default function PopularBookPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <SidebarMenu />

      {/* Main content */}
      <div className="flex-1 p-1 flex flex-col gap-1">
        {/* Navbar on top */}
        <NavbarMenu />

        {/*PopularBook component just below Navbar */}
        <PopularBook/>
      </div>
    </div>
  );
}
