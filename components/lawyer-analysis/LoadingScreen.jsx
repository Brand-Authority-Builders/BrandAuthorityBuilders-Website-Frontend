// 

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loadingText, setLoadingText] = useState("Initializing intelligence engine...");

  useEffect(() => {
    const texts = [
      "Aggregating local search volumes...",
      "Cross-referencing competitor matrices...",
      "Calculating intent-based pipeline deficit...",
      "Compiling executive report..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % texts.length;
      setLoadingText(texts[i]);
    }, 600); // Fast changes feel like heavy computation

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full bg-neutral-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Futuristic Scanner element */}
        <div className="relative h-1 w-full bg-neutral-800 rounded-full overflow-hidden mb-8">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              ease: "linear",
            }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-rose-500 to-transparent"
          />
        </div>

        <div className="space-y-4 font-mono">
          <div className="flex items-center text-rose-500 text-sm">
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse mr-3" />
            MARKET_ANALYSIS_ACTIVE
          </div>
          
          <motion.p
            key={loadingText}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-neutral-300 text-lg tracking-tight"
          >
            {loadingText}
          </motion.p>
          
          <div className="text-xs text-neutral-600 mt-8 uppercase tracking-widest border-t border-neutral-800 pt-4">
            Private Market Intelligence / Authorized Access Only
          </div>
        </div>
      </div>
    </div>
  );
}