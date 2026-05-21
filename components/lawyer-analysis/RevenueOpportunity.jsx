import { motion } from "framer-motion";

function formatCurrency(num) {
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)}Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`;
  return `₹${num}`;
}

export default function RevenueOpportunity({ report }) {
  // Calculate projected losses
  const monthlyAvg = (report.revenue_min + report.revenue_max) / 2;
  const yearlyLoss = monthlyAvg * 12;
  const fiveYearLoss = yearlyLoss * 5;

  return (
    <section className="py-24 md:py-32 bg-[#000000] overflow-hidden text-white">
      {/* Subtle brand pattern background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#FFFFFF_10px,#FFFFFF_11px)]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-[#FF5B4D]">
            The Cost of Invisibility
          </div>
          <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight">
             Searches, Enquiries, & Clients you are losing each month!
          </h2>
          <p className="mt-6 text-xl text-[#CCCCCC] leading-relaxed">
            Based on {report.searches.toLocaleString()} people actively looking for representation in {report.city} this month, this is the estimated capital currently flowing to your visible competitors.
          </p>
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: The Monthly Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-[#2C3E50]/20 border border-[#2C3E50] rounded-[32px] p-10 md:p-12 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-white mb-10 border-b border-[#2C3E50] pb-6">
              Current Monthly Deficit
            </h3>
            
            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[#CCCCCC] text-sm uppercase tracking-wide">Missed Monthly Revenue</p>
                  <p className="text-5xl font-bold text-white mt-2">
                    {formatCurrency(report.revenue_min)} <span className="text-[#666666] text-3xl font-light">to</span> {formatCurrency(report.revenue_max)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-[#2C3E50]">
                <div>
                  <p className="text-[#666666] text-xs uppercase tracking-wide mb-1">Avg. Case Value</p>
                  <p className="text-xl font-semibold text-white">{formatCurrency(report.avg_client_value_min)}+</p>
                </div>
                <div>
                  <p className="text-[#666666] text-xs uppercase tracking-wide mb-1">Lost Consultations</p>
                  <p className="text-xl font-semibold text-[#FF5B4D]">{report.inquiries_min} - {report.inquiries_max} / month</p>
                </div>
              </div>
            </div>
            <p className="mt-8 text-[11px] text-[#666666] leading-relaxed">
                *Illustrative estimates based on local search volume and typical family-law engagement fees. Actual outcomes depend on firm reputation and specific case complexity.
              </p>
          </motion.div>

          {/* Right Column: The 5-Year Impact Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white leading-tight">
                The Compounding Loss
              </h3>
              <p className="mt-3 text-[#CCCCCC]">
                Digital visibility is a winner-takes-most ecosystem. Here is the projected value of cases lost to competitors over time if current visibility remains unchanged.
              </p>
            </div>

            {/* Custom Persuasive Graph */}
            <div className="space-y-6 pt-6">
              {[
                { label: "1 Month Loss", value: formatCurrency(monthlyAvg), width: "15%", delay: 0.4 },
                { label: "1 Year Projected Loss", value: formatCurrency(yearlyLoss), width: "45%", delay: 0.6 },
                { label: "5 Year Projected Loss", value: formatCurrency(fiveYearLoss), width: "100%", delay: 0.8, isHighlight: true }
              ].map((bar, i) => (
                <div key={i} className="relative">
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className={bar.isHighlight ? "text-[#FF5B4D]" : "text-white"}>{bar.label}</span>
                    <span className="text-white">{bar.value}</span>
                  </div>
                  <div className="h-4 w-full bg-[#2C3E50]/30 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: bar.width }}
                      transition={{ duration: 1.2, delay: bar.delay, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className={`h-full rounded-full ${bar.isHighlight ? "bg-[#FF5B4D]" : "bg-[#2C3E50]"}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

