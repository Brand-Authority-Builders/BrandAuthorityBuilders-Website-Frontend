import { motion } from "framer-motion";

export default function AnalysisHero({ report }) {
  return (
    <section className="relative bg-[#FFE8E6] py-20 md:py-28 lg:py-32 overflow-hidden font-sans">
      {/* Brand Guideline: Diagonal Speed Lines Pattern (10-20% opacity) */}
      <div 
        className="absolute inset-0 opacity-[0.15] pointer-events-none" 
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #CCCCCC 0, #CCCCCC 1px, transparent 1px, transparent 40px)' }} 
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        {/* Grid Container: Stacks on mobile, 50/50 split on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative (Appears FIRST on mobile) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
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
                {/* Subtle Brand Red underline highlight */}
                <span className="absolute bottom-1 left-0 w-full h-2 bg-[#FF5B4D]/20 -z-10"></span>
              </span> People in {report.city} search and find Divorce Lawyer every month on Google.
            </h1>

            <p className="mt-6 md:mt-8 text-lg md:text-xl text-[#666666] leading-relaxed font-normal">
              When someone searches for divorce lawyers in {report.city}, they are usually ready to hire a divorce lawyer for their case. Right now, those clients may be going to your competitors.
            </p>
            
          </motion.div>

          {/* Right Column: Video Embed (Appears SECOND on mobile) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-2xl mx-auto lg:mx-0"
          >
            {/* Soft glowing effect behind the video */}
            <div className="absolute inset-0 bg-[#FF5B4D] rounded-[24px] blur-2xl opacity-20 animate-pulse translate-y-4" />
            
            {/* 16:9 Aspect Ratio Container with Premium White Border */}
            <div className="relative w-full aspect-video rounded-[24px] overflow-hidden shadow-2xl bg-[#000000] border-[6px] border-[#FFFFFF]">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/_dTLq5WRfHs?si=sgnE3qbH6q0u961z&autoplay=1&controls=1" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
