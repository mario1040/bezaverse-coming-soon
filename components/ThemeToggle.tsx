"use client";

import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const icon = mounted ? (theme === "dark" ? "☀️" : "🌙") : "";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 100,
        width: 56,
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        border: "1px solid rgba(255,255,255,0.15)",
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(8px)",
        color: "white",
        transition: "background-color 1.5s ease, color 1.5s ease",
      }}
    >
      {icon}
    </button>
  );
}
