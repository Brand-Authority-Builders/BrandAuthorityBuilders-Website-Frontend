import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function AnalysisHero({ report }) {

  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="relative bg-[#FFE8E6] py-20 md:py-28 lg:py-32 overflow-hidden font-sans">

        {/* Brand Guideline: Diagonal Speed Lines Pattern */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #CCCCCC 0, #CCCCCC 1px, transparent 1px, transparent 40px)"
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">

          {/* Grid Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut"
              }}
              className="w-full max-w-2xl mx-auto lg:mx-0"
            >

              <div className="inline-flex items-center space-x-3 mb-6 md:mb-8">

                <span className="flex h-2 w-2 rounded-full bg-[#FF5B4D] animate-pulse"></span>

                <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#666666] uppercase">
                  Executive Practice Analysis • {report.city}
                </span>

              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#000000] leading-[1.15]">

                <span className="text-[#FF5B4D] relative inline-block">

                  {report.searches.toLocaleString()}+

                  {/* Highlight */}
                  <span className="absolute bottom-1 left-0 w-full h-2 bg-[#FF5B4D]/20 -z-10"></span>

                </span>

                {" "}
                People in {report.city} search and find Divorce Lawyer every month on Google.

              </h1>

              <p className="mt-6 md:mt-8 text-lg md:text-xl text-[#666666] leading-relaxed font-normal">
                When someone searches for divorce lawyers in {report.city}, they are usually ready to hire a divorce lawyer for their case. Right now, those clients may be going to your competitors.
              </p>

            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut"
              }}
              className="relative w-full max-w-2xl mx-auto lg:mx-0"
            >

              {/* Glow */}
              <div className="absolute inset-0 bg-[#FF5B4D] rounded-[24px] blur-2xl opacity-20 animate-pulse translate-y-4 pointer-events-none" />

              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="relative w-full aspect-video rounded-[24px] overflow-hidden shadow-2xl border-[6px] border-white group cursor-pointer z-10"
              >

                {/* Thumbnail Image */}
                <Image
  src="https://img.youtube.com/vi/_dTLq5WRfHs/maxresdefault.jpg"
  alt="Video Thumbnail"
  fill
  className="object-cover"
  unoptimized
/>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300 pointer-events-none" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

                  <div className="h-20 w-20 rounded-full bg-[#FF5B4D] flex items-center justify-center shadow-2xl shadow-[#FF5B4D]/30 group-hover:scale-110 transition-all duration-300">

                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="white"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>

                  </div>

                </div>

              </button>

            </motion.div>

          </div>

        </div>

      </section>

      {/* VIDEO MODAL */}
      <AnimatePresence>

        {isVideoOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >

            {/* Backdrop */}
            <div
              className="absolute inset-0"
              onClick={() => setIsVideoOpen(false)}
            />

            {/* Modal */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl aspect-video rounded-[24px] overflow-hidden shadow-2xl bg-black z-10"
            >

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-20 h-12 w-12 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all duration-300"
              >

                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </svg>

              </button>

              {/* Video */}
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/_dTLq5WRfHs?autoplay=1"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}