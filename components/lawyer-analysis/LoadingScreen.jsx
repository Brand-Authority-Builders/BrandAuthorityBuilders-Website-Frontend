import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {

  const [loadingText, setLoadingText] = useState(
    "Analyzing local legal market trends..."
  );

  useEffect(() => {

    const texts = [
      "Analyzing local legal market trends...",
      "Reviewing competitor visibility...",
      "Calculating client acquisition opportunities...",
      "Generating executive intelligence report..."
    ];

    let i = 0;

    const interval = setInterval(() => {

      i = (i + 1) % texts.length;

      setLoadingText(texts[i]);

    }, 1800);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="min-h-screen w-full bg-[#FFF8F7] flex items-center justify-center px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5B4D]/10 blur-3xl" />

      </div>

      <div className="relative w-full max-w-2xl">

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut"
          }}
          className="rounded-[32px] border border-[#FFD7D2] bg-white/80 backdrop-blur-xl shadow-[0_10px_60px_rgba(0,0,0,0.06)] p-8 md:p-12"
        >

          {/* Top Label */}
          <div className="flex items-center justify-center mb-8">

            <div className="inline-flex items-center gap-3 rounded-full bg-[#FFF1EF] border border-[#FFD7D2] px-5 py-2">

              <span className="h-2 w-2 rounded-full bg-[#FF5B4D] animate-pulse" />

              <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#FF5B4D]">
                Preparing Market Intelligence
              </span>

            </div>

          </div>

          {/* Heading */}
          <div className="text-center">

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#111111] leading-tight">

              Building Your Practice Growth Report

            </h2>

            <p className="mt-4 text-base md:text-lg text-[#666666] leading-relaxed max-w-xl mx-auto">

              We&apos;re analyzing search demand, competitive visibility, and client acquisition opportunities specific to your legal market.

            </p>

          </div>

          {/* Progress */}
          <div className="mt-10">

            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#FFE3DE]">

              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: "linear"
                }}
                className="absolute inset-y-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF5B4D] to-transparent"
              />

            </div>

          </div>

          {/* Dynamic Status */}
          <motion.div
            key={loadingText}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 text-center"
          >

            <p className="text-sm md:text-base text-[#444444] font-medium">

              {loadingText}

            </p>

          </motion.div>

          {/* Bottom Note */}
          <div className="mt-10 pt-6 border-t border-[#F3D4CF] text-center">

            <p className="text-xs tracking-[0.18em] uppercase text-[#999999]">

              Confidential • Executive Use Only

            </p>

          </div>

        </motion.div>

      </div>

    </div>
  );
}