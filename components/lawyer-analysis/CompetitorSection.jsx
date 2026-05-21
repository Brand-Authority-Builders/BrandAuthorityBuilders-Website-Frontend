import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CompetitorSection({ report }) {
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Safely grab up to 2 images and check if we are dealing with a single screenshot
  const images = report.competitor_images?.slice(0, 2) || [];
  const isSingleImage = images.length === 1;

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Narrative */}
          <div className="lg:col-span-5">
            <div className="text-xs font-bold tracking-widest text-[#FF5B4D] uppercase mb-4">
              Active Market Defection
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#000000] leading-[1.2]">
              Lawyers in {report.city} are getting calls you should be getting.

            </h2>
            <p className="mt-6 text-lg text-[#666666] leading-relaxed">
              In most cities, only a handful of law firms and lawyers dominate Google Maps and organic search. Because they show up first, they receive the majority of consultation inquiries every single month.
            </p>
            <ul className="mt-8 space-y-4 border-l-2 border-[#FFE8E6] pl-6">
              <li className="text-[#666666]">
                <strong className="text-[#000000]">Immediate Trust:</strong> Clients naturally trust the practices Google recommends at the top of the page.
              </li>
              <li className="text-[#666666]">
                <strong className="text-[#000000]">Consistent Case loads:</strong> Early digital visibility creates a steady, predictable flow of new retainers.
              </li>
            </ul>
            <p className="mt-8 text-sm font-bold text-[#2C3E50] uppercase tracking-widest flex items-center gap-2">
              <span className="w-6 h-[1px] bg-[#2C3E50]"></span> Click Images to expand
            </p>
          </div>

          {/* Right Column: Dynamic Image Layout */}
          <div className="lg:col-span-7 relative mt-12 lg:mt-0">
            
            {isSingleImage ? (
              
              /* --- SINGLE IMAGE LAYOUT --- */
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                onClick={() => setSelectedImage(images[0])}
                className="relative w-full rounded-xl overflow-hidden border border-[#CCCCCC] shadow-lg bg-[#FFFFFF] cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between px-4 py-3 bg-[#F9F9F9] border-b border-[#CCCCCC]">
                  <span className="text-xs font-bold text-[#666666] uppercase tracking-wider">
                    Competitor Intelligence Capture
                  </span>
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5B4D]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#CCCCCC]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2ECC71]"></div>
                  </div>
                </div>
                <Image src={images[0]} alt="Competitor Data" width={1200} height={800} className="w-full h-auto" />
                
                <div className="absolute inset-0 bg-[#000000]/0 hover:bg-[#000000]/20 flex items-center justify-center transition-colors">
                  <div className="opacity-0 hover:opacity-100 bg-[#FFFFFF] text-[#000000] px-6 py-3 rounded-full font-bold shadow-xl transition-opacity">
                    Enlarge Evidence
                  </div>
                </div>
              </motion.div>

            ) : (

              /* --- MULTIPLE IMAGES LAYOUT (Staggered Overlap) --- */
              <div className="relative h-[300px] sm:h-[450px] lg:h-[500px] w-full group perspective-1000">
                {images.map((image, index) => (
                  <motion.div
                    key={image}
                    initial={{ opacity: 0, x: index === 0 ? 30 : -30, y: 30 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    onClick={() => setSelectedImage(image)}
                    className={`absolute rounded-xl overflow-hidden border border-[#CCCCCC] shadow-lg bg-[#FFFFFF] cursor-pointer transition-transform duration-500 hover:scale-[1.02] ${
                      index === 0 
                        ? "top-0 right-0 w-[90%] sm:w-[85%] z-20" 
                        : "bottom-0 sm:bottom-10 left-0 w-[85%] sm:w-[80%] z-10 opacity-80 sm:opacity-70 group-hover:opacity-100 group-hover:z-30"
                    }`}
                  >
                    <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-[#F9F9F9] border-b border-[#CCCCCC]">
                      <span className="text-[10px] sm:text-xs font-bold text-[#666666] uppercase tracking-wider truncate mr-4">
                        Intelligence Capture
                      </span>
                      <div className="flex space-x-1.5 shrink-0">
                        <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#FF5B4D]"></div>
                        <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#CCCCCC]"></div>
                        <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#2ECC71]"></div>
                      </div>
                    </div>
                    <Image src={image} alt="Competitor Data" width={1200} height={800} className="w-full h-auto" />
                    
                    <div className="absolute inset-0 bg-[#000000]/0 hover:bg-[#000000]/20 flex items-center justify-center transition-colors">
                      <div className="opacity-0 hover:opacity-100 bg-[#FFFFFF] text-[#000000] px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-full font-bold shadow-xl transition-opacity">
                        Enlarge Evidence
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
            
          </div>
        </div>
      </div>

      {/* Lightbox Modal (Applies to both layouts) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/95 backdrop-blur-sm p-4 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl max-h-full rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10">
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="bg-[#000000]/70 hover:bg-[#FF5B4D] text-[#FFFFFF] rounded-full p-2 md:p-3 backdrop-blur-md transition-colors border border-[#333333]"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="overflow-auto max-h-[85vh] md:max-h-full bg-[#FFFFFF]">
                <Image 
                  src={selectedImage} 
                  alt="Enlarged Competitor Data" 
                  width={1920} 
                  height={1080} 
                  className="w-full h-auto object-contain" 
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}