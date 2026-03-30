"use client"
import { useEffect } from "react";
import { motion } from "framer-motion";
import initPlanet3D from "@/components/3D/planet"
import ScrollIndicator from "@/components/ScrollIndicator";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {

  useEffect(() => {
    const engine = initPlanet3D();
    
    return () => {
      if (engine && engine.renderer) {
        const gl = engine.renderer.getContext();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        engine.renderer.dispose();
      }
    }
  }, []);

  const companyName = "BEZAVERSE";

  return (
    <div className="page overflow-hidden">
      <ThemeToggle />
      
      <section className="hero_main relative min-h-screen flex items-center justify-center">
        
        {/* ========================================= */}
        {/* حاوية عناصر الفضاء (نيازك + صواريخ) */}
        {/* ========================================= */}
        <div className="space-elements-container absolute inset-0 z-5 pointer-events-none overflow-hidden">
          
          {/* 4 نيازك بأشكال وتوقيتات مختلفة */}
          <div className="meteor m-1"></div>
          <div className="meteor m-2"></div>
          <div className="meteor m-3"></div>
          <div className="meteor m-4"></div>

          {/* صاروخ 1: من أسفل اليسار لأعلى اليمين */}
          <div className="rocket r-1">
            <div className="rocket-body"><div className="rocket-window"></div></div>
            <div className="rocket-flame"></div>
          </div>

          {/* صاروخ 2: من أسفل اليمين لأعلى اليسار (حجم أصغر) */}
          <div className="rocket r-2">
            <div className="rocket-body"><div className="rocket-window"></div></div>
            <div className="rocket-flame"></div>
          </div>

          {/* صاروخ 3: من منتصف اليسار لأعلى اليمين (زاوية حادة) */}
          <div className="rocket r-3">
            <div className="rocket-body"><div className="rocket-window"></div></div>
            <div className="rocket-flame"></div>
          </div>

        </div>
        {/* ========================================= */}

        <div className="content relative z-10 text-center pointer-events-none">
          <motion.h1 
            className="flex flex-wrap justify-center text-8xl md:text-[12rem] font-black tracking-tighter leading-none "
          >
            {companyName.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ y: 100, opacity: 0, filter: "blur(20px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 1,
                  delay: index * 0.1,
                  ease: [0.2, 0.65, 0.3, 0.9],
                }}
                style={{ animationDelay: `${index * 0.15}s` }}
                className="inline-block transition-all duration-500 pointer-events-auto cursor-default text-glow"
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-8 space-y-4"
          >
            <p className="max-w-xl mx-auto text-lg md:text-xl font-light tracking-wide text-white/50 uppercase">
              We create AI-powered solutions that simplify operations and elevate performance.
              Built for businesses ready to scale with precision and confidence.
            </p>

            <motion.button 
              whileHover={{ scale: 1.05, letterSpacing: "0.2em" }}
              whileTap={{ scale: 0.95 }}
              className="cta_btn mt-10 px-12 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs transition-all hover:bg-blue-500 hover:text-white"
            >
              Coming Soon
            </motion.button>
          </motion.div>
        </div>

        <canvas className="planet-3D" />
        
        <ScrollIndicator />
      </section>

      <section className="h-screen bg-black" />
    </div>
  );
}