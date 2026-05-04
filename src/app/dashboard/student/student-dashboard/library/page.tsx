"use client";

import { useState } from "react";
import SidebarMenu from "../components/SidebarMenu";
import NavbarLibrary from "./components/NavbarLibrary"


export default function LibraryPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
  <>

    <div className="flex">
      <SidebarMenu />

      <div className="flex-1 p-4">
       <NavbarLibrary/>
      </div>
      
   
    </div>
    
  </>
  
  );
}