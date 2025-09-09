"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import MoonIcon from "@/components/icons/MoonIcon";
import SunIcon from "@/components/icons/SunIcon";

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-14 h-7 bg-background rounded-full animate-pulse"></div>
    );
  }

  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className={`
    relative w-14 h-7 rounded-full transition-transform duration-500 ease-in-out
    ${isDark ? "bg-primary" : "bg-background"}
    outline-none
  `}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <div
        className={`
      w-6 h-6 bg-white rounded-full shadow-md
       transition-transform  duration-500 ease-in-out
      ${isDark ? "translate-x-7" : "translate-x-0.5"}
    `}
      >
        <div className="flex items-center justify-center w-full h-full">
          {isDark ? <MoonIcon /> : <SunIcon />}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;
