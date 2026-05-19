// 

import { motion } from "framer-motion";

function formatCurrency(num) {
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`;
  return `₹${num}`;
}

export default function RevenueOpportunity({ report }) {
  return (
    <section className="py-24 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-rose-600">
            The Cost of Invisibility
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-neutral-950">
            The Retainers Being Left on the Table
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Based on {report.searches.toLocaleString()} people actively looking for lawyers in {report.city} this month, this is the estimated revenue currently going to your visible competitors.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-[32px] shadow-xl border border-neutral-200 overflow-hidden"
        >
          <div className="grid lg:grid-cols-5">
            
            <div className="lg:col-span-3 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-neutral-100">
              <h3 className="text-xl font-bold text-neutral-900 mb-8">The Search-to-Retainer Path</h3>
              <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-[27px] before:w-0.5 before:bg-neutral-100">
                {[
                  { label: "Total Local Searches", val: report.searches.toLocaleString(), sub: "People searching for divorce lawyers" },
                  { label: "Potential Profile Views", val: `${report.visitors_min} - ${report.visitors_max}`, sub: "Users clicking on top search results" },
                  { label: "Consultation Inquiries", val: `${report.inquiries_min} - ${report.inquiries_max}`, sub: "Calls and emails to the firm" },
                  { label: "New Retained Clients", val: `${report.clients_min} - ${report.clients_max}`, sub: "Cases successfully booked" }
                ].map((step, i) => (
                  <div key={i} className="relative flex items-start gap-6">
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white border-4 border-rose-50 shadow-sm">
                      <span className="text-rose-600 font-bold">{i + 1}</span>
                    </div>
                    <div className="pt-2">
                      <div className="text-2xl font-bold text-neutral-900">{step.val}</div>
                      <div className="text-sm font-semibold text-neutral-700 mt-1">{step.label}</div>
                      <div className="text-xs text-neutral-500 mt-1">{step.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 bg-neutral-950 p-8 md:p-12 text-white flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-widest text-rose-500 uppercase">
                Missed Monthly Revenue
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl md:text-6xl font-extrabold tracking-tight">
                  {formatCurrency(report.revenue_min)}
                </span>
                <span className="text-2xl text-neutral-500">to</span>
              </div>
              <div className="mt-1 text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-400">
                {formatCurrency(report.revenue_max)}
              </div>
              
              <div className="mt-12 space-y-4 pt-8 border-t border-neutral-800">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400">Avg. Case Value / Retainer</span>
                  <span className="font-bold text-white">{formatCurrency(report.avg_client_value_min)} - {formatCurrency(report.avg_client_value_max)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400">Local Visibility Opportunity</span>
                  <span className="inline-flex items-center rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                    High Potential
                  </span>
                </div>
              </div>
              
              <p className="mt-8 text-[11px] text-neutral-600 leading-relaxed">
                *Illustrative estimates based on local search volume and typical family-law engagement fees[cite: 1136]. Actual outcomes depend on firm reputation, consultation experience, and specific case complexity[cite: 1137].
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
