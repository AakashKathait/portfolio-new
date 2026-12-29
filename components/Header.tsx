"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { ease } from "./Tile";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = resolvedTheme === "dark";

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-6">
        <a href="#home" className="font-display text-lg font-extrabold tracking-tight text-ink">
          Aakash Kathait
        </a>
        <nav className="flex items-center gap-0 text-xs font-semibold sm:gap-1 sm:text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-xl px-2 py-3 transition-colors sm:px-3.5 ${
                link.href === "#contact"
                  ? "bg-inverse text-inverse-ink hover:bg-accent hover:text-on-accent"
                  : "text-ink hover:bg-tile"
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            aria-label="Toggle Dark Mode"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="ml-1 grid size-11 place-items-center rounded-xl text-ink transition-colors hover:bg-tile"
          >
            {mounted && (
              <motion.svg
                key={isDark ? "sun" : "moon"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease }}
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                {isDark ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
                )}
              </motion.svg>
            )}
          </button>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
