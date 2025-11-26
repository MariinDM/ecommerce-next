"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Sidenav() {
  const [isOpen, setIsOpen] = useState(false);

  const routes = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <nav className="w-full bg-gray-800 p-4 flex justify-between items-center z-30">
        <Image
          src="/text-logo.png"
          alt="Logo"
          loading="eager"
          width={200}
          height={32}
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-4 text-white">
          {routes.map((route) => (
            <li key={route.path}>
              <Link href={route.path} className="hover:underline">
                {route.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden text-white">
          <button
            aria-label="Toggle Menu"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-700 rounded"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <nav className="fixed top-16 left-0 right-0 bg-gray-800 text-white md:hidden z-20">
          <ul className="space-y-0">
            {routes.map((route) => (
              <li key={route.path}>
                <Link
                  href={route.path}
                  className="block px-4 py-3 hover:bg-gray-700 transition-colors border-b border-gray-700"
                  onClick={handleLinkClick}
                >
                  {route.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
