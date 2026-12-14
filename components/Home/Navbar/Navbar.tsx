"use client";

import ThemeToogle from "@/components/Helper/ThemeToogle";
import { NavLinks } from "@/Constant/Constants";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [navBg, setNavBg] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [activeLink, setActiveLink] = useState("#hero");

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) {
        setNavBg(true);
      } else {
        setNavBg(false);
      }
    };

    window.addEventListener("scroll", handler);

    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      className={`
      fixed top-4 sm:top-6 left-1/2 -translate-x-1/2
      w-[92%] lg:w-[85%]
      z-50
      rounded-[2rem]
      border border-blue-200/70 dark:border-blue-900/60
      transition-all duration-300
      overflow-hidden

      ${navBg
          ? "bg-white/80 dark:bg-slate-950/80 shadow-xl backdrop-blur-md"
          : "bg-white/40 dark:bg-slate-950/40 backdrop-blur-md"
        }

      ${showNav ? "max-lg:h-[420px]" : "h-16 lg:h-[72px]"}
      `}
    >
      {/* TOP NAV */}
      <div className="flex items-center justify-between h-16 lg:h-[72px] px-4 sm:px-6">
        {/* LEFT - Identity */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-3">
            <img
              src="/images/image_2.jpg"
              alt="Raina"
              className="w-10 h-10 rounded-full object-cover border border-zinc-300 dark:border-zinc-700"
            />

            <div className="leading-tight">
              <h1 className="text-sm font-bold text-zinc-900 dark:text-white">
                Raina Disa Wibowo
              </h1>
              <p className="text-xs font-light text-zinc-600 dark:text-zinc-300">
                Software Engineering Student
              </p>
            </div>
          </div>
        </div>

        {/* CENTER - Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              onClick={() => setActiveLink(link.href)}
              className={`
              relative
              text-gray-800 dark:text-white
              font-semibold
              transition-all duration-300

              after:content-['']
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:bg-blue-600
              dark:after:bg-blue-400
              after:transition-all
              after:duration-300

              ${activeLink === link.href ? "after:w-full" : "after:w-0"}
              `}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          {/* Mobile Burger */}
          <button onClick={() => setShowNav(!showNav)} className="lg:hidden">
            {showNav ? (
              <X className="w-6 h-6 text-gray-800 dark:text-white" />
            ) : (
              <Menu className="w-6 h-6 text-gray-800 dark:text-white" />
            )}
          </button>
          {/* Theme Toggle */}
          <ThemeToogle />
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
        lg:hidden
        flex flex-col items-center justify-center
        gap-8
        transition-all duration-300

        ${showNav
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10 pointer-events-none"
          }
        `}
      >
        {NavLinks.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            onClick={() => {
              setActiveLink(link.href);
              setShowNav(false);
            }}
            className={`
            relative
            text-lg
            font-medium
            text-gray-800 dark:text-white
            transition-all duration-300

            after:content-['']
            after:absolute
            after:left-0
            after:-bottom-1
            after:h-[2px]
            after:bg-blue-600
            dark:after:bg-blue-400
            after:transition-all
            after:duration-300

            ${activeLink === link.href ? "after:w-full" : "after:w-0"}
            `}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
