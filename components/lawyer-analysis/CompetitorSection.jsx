
import Image from "next/image";
import { motion } from "framer-motion";

export default function CompetitorSection({ report }) {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5">
            <div className="text-xs font-bold tracking-widest uppercase text-rose-600">
              Lost Client Opportunities
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight">
              The Firms Getting the Calls You Should Be Getting.
            </h2>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
              In most cities, only a handful of law firms dominate Google and Google Maps. Because they show up first, they receive the majority of consultation inquiries every single month.
            </p>
            <ul className="mt-8 space-y-4 border-l-2 border-rose-100 pl-6">
              <li className="text-neutral-700"><strong className="text-neutral-900">Immediate Trust:</strong> Clients naturally trust the firms Google recommends at the top of the page.</li>
              <li className="text-neutral-700"><strong className="text-neutral-900">Consistent Caseloads:</strong> Early digital visibility creates a steady, predictable flow of new retainers.</li>
            </ul>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative h-[600px] w-full">
              {report.competitor_images.slice(0, 2).map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0, x: index === 0 ? 40 : -40, y: 40 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`absolute rounded-2xl overflow-hidden border border-neutral-200 shadow-2xl bg-white ${
                    index === 0 ? "top-0 right-0 w-[85%] z-20" : "bottom-0 left-0 w-[80%] z-10 opacity-60 hover:opacity-100 hover:z-30 transition-opacity"
                  }`}
                >
                  <div className="flex items-center justify-between px-4 py-3 bg-neutral-50 border-b border-neutral-200">
                    <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Local Competitor Visibility</span>
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    </div>
                  </div>
                  <Image src={image} alt="Competitor Data" width={1200} height={800} className="w-full h-auto" />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
