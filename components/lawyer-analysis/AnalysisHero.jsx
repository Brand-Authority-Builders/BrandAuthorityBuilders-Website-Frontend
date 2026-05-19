import { motion } from "framer-motion";

export default function AnalysisHero({ report }) {
  return (
    <section className="relative bg-neutral-950 text-white py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center space-x-2 rounded-full border border-neutral-800 bg-neutral-900/50 px-4 py-2 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
              Private Practice Analysis • {report.city}
            </span>
          </div>

          <h1 className="mt-8 text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            People in <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">{report.city}</span> are Actively Searching for a Divorce Lawyer.
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-neutral-400 leading-relaxed font-light max-w-3xl">
            When someone searches for divorce representation, they are ready to book a consultation. Right now, those calls are going to your competitors.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Local Monthly Searches", value: `${report.searches.toLocaleString()}+`, highlight: false },
            { label: "Lost Consultation Calls", value: `${report.inquiries_max}+`, highlight: false },
            { label: "Competitor Visibility", value: `${report.competition_score}/100`, highlight: false },
            { label: "Missed Retainer Value", value: "₹10L+", highlight: true },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
              className={`relative rounded-[24px] p-8 border ${
                stat.highlight 
                  ? "bg-gradient-to-br from-rose-600 to-rose-900 border-rose-500 shadow-[0_0_40px_-10px_rgba(225,29,72,0.5)]" 
                  : "bg-neutral-900/50 border-neutral-800 backdrop-blur-sm"
              }`}
            >
              <div className={`text-sm font-medium tracking-wide ${stat.highlight ? "text-rose-200" : "text-neutral-500"}`}>
                {stat.label}
              </div>
              <div className={`mt-4 text-4xl md:text-5xl font-bold tracking-tight ${stat.highlight ? "text-white" : "text-neutral-100"}`}>
                {stat.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}