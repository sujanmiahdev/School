"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaYoutube, FaTwitter } from "react-icons/fa";
import AuthButtons from "./AuthButtons";

export default function RoutingHeader() {
  return (
    <header className="w-full shadow-lg z-50 bg-yellow-400 dark:bg-gray-800 transition-colors duration-300">

      {/* Top Row */}
      <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-6 py-3 gap-4 w-full">

        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col items-center md:items-start flex-none"
        >
          <div className="w-20 h-20 relative">
            <Image
              src="/image/kbmhs-logo.png"
              alt="KBMHS Logo"
              fill
              className="object-contain"
            />
          </div>
        </Link>

        {/* School Name */}
        <h1 className="
          text-xl sm:text-2xl md:text-3xl lg:text-4xl
          font-extrabold text-center text-black dark:text-white
          px-2 leading-tight
        ">
          Kumulli Bachchu Mia Model High School
        </h1>

        {/* Social Icons */}
        <div className="flex gap-4 justify-center md:justify-end text-gray-600 flex-none">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-800 transition"
          >
            <FaFacebookF size={28} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 transition"
          >
            <FaYoutube size={28} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaTwitter size={28} />
          </a>
        </div>

      </div>

     {/* Bottom Row: Address */}
<div className="relative text-center font-bold text-xs sm:text-sm md:text-base pb-1 transition-colors duration-300">
  
  <p>Established: 2012</p>
  <p className="text-green-700 dark:text-green-400">
    Kumolli, Manikganj Sadar, Manikganj-1800
  </p>

  {/* AuthButtons – small screen center, big screen right */}
  <div
    className="
      mt-2 
      flex justify-center
      md:mt-0 md:flex-none
      md:absolute md:right-4 md:top-1/2 md:-translate-y-1/2
    "
  >
    <AuthButtons />
  </div>

</div>


    </header>
  );
}
