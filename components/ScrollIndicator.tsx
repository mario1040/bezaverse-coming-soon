"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollIndicator() {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    // Find hero section to base the scroll trigger on
    const hero = document.querySelector(".hero_main") as HTMLElement | null;
    if (!hero) return;

    const heroHeight = hero.offsetHeight || window.innerHeight;
    const fadePx = Math.max(1, Math.floor(heroHeight * 0.2)); // first 20%

    const st = ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: `+=${fadePx}`,
      scrub: true,
      onUpdate(self) {
        // map progress 0..1 to opacity 1..0
        const p = Math.min(1, Math.max(0, self.progress));
        const opacity = 1 - p;
        el.style.opacity = String(opacity);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const handleClick = () => {
    const hero = document.querySelector(".hero_main") as HTMLElement | null;
    if (!hero) return;
    const top = hero.offsetTop + hero.offsetHeight;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapRef}
      onClick={handleClick}
      role="button"
      aria-label="Scroll down"
      style={{
        position: "fixed",
        bottom: 40,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 120,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
        userSelect: "none",
        pointerEvents: "auto",
      }}
    >
      <span
        style={{
          fontSize: 10,
          letterSpacing: "0.3em",
          opacity: 0.35,
          color: "white",
          fontWeight: 500,
        }}
      >
        SCROLL
      </span>

      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: [0, 1, 0], y: [0, -10, 0] }}
        transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <ChevronDown color="white" size={22} />
      </motion.div>
    </div>
  );
}
