"use client";

import { useState } from "react";
import SidebarMenu from "../../components/SidebarMenu";
import NavbarMenu from "../components/NavbarLibrary"
import EBook from "./components/EBook"




export default function EBookPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <SidebarMenu />

     {/* Main content */}
      <div className="flex-1 p-1 flex flex-col gap-1">
        {/* Navbar on top */}
        <NavbarMenu />

        {/* EBook component just below Navbar */}
        < EBook/>
      </div>
    </div>
  );
}
