import { motion } from "framer-motion";

export default function GrowthOpportunities({ report }) {
  return (
    <section className="py-24 md:py-32 bg-[#FFE8E6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-bold tracking-widest uppercase text-[#FF5B4D]">
            The Authority Roadmap
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-[#000000]">
            Steps for Ranking #1 for Divorce Lawyer in {report.city} Related Searches.
          </h2>
          <p className="mt-6 text-lg text-[#666666] leading-relaxed">
            Improving your firm&apos;s visibility is not about aggressive advertising. It is about establishing digital architecture so your practice is the undisputed choice when someone specifically needs a lawyer in {report.city}.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          {report.growth_points.map((point, index) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex gap-6 p-8 rounded-[24px] bg-white border border-white hover:border-[#FF5B4D]/30 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="mt-1 flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFE8E6] text-[#FF5B4D] group-hover:bg-[#FF5B4D] group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#000000]">{point}</h3>
                <p className="mt-2 text-[#666666] text-sm leading-relaxed">
                  Systematically establish trust and digital prominence so your firm captures the high-intent inquiries currently bypassing your practice.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 rounded-[24px] bg-white p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-[#2ECC71] shadow-sm"
        >
          <div className="flex items-center gap-5">
            <div className="h-14 w-14 rounded-full bg-[#2ECC71]/10 flex items-center justify-center shrink-0">
               <svg className="w-7 h-7 text-[#2ECC71]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="text-[#000000] font-bold text-lg">100% Compliant with BCI Guidelines</h4>
              <p className="text-sm text-[#666666] mt-1 max-w-2xl">
                Our strategies are strictly informational and designed to adhere to Section 36 of the Bar Council Of India Rules[cite: 1154]. We engineer discoverability, not solicitation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}