"use client";

import { useState } from "react";
import SidebarMenu from "../../components/SidebarMenu";
import NavbarMenu from "../components/NavbarLibrary"
import IssuedBooks from "./components/IssuedBooks"




export default function IssuedBookPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">
      <SidebarMenu />

      {/* Main content */}
      <div className="flex-1 p-1 flex flex-col gap-1">
        {/* Navbar on top */}
        <NavbarMenu />

        {/* IssuedBooks component just below Navbar */}
        < IssuedBooks/>
      </div>
    </div>
  );
}
