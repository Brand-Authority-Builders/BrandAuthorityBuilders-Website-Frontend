// import { motion } from "framer-motion";

// export default function GrowthOpportunities({ report }) {

//   return (
//     <section className="py-28 bg-[#FFE8E6] overflow-hidden">

//       <div className="max-w-7xl mx-auto px-6">

//         <div className="max-w-4xl">

//           <div className="text-sm font-semibold tracking-widest uppercase text-[#FF5B4D]">
//             Visibility Growth Areas
//           </div>

//           <h2 className="mt-4 text-5xl md:text-6xl font-bold leading-tight">
//             Key Opportunities To Strengthen Search Visibility
//           </h2>

//           <p className="mt-8 text-xl text-neutral-700 leading-relaxed">
//             In most Indian cities, only a small number of law firms currently dominate Google visibility.
//             This creates a major opportunity for firms that improve their digital presence early and consistently.
//           </p>

//         </div>

//         <div className="mt-20 grid lg:grid-cols-2 gap-8">

//           {report.growth_points.map((point, index) => (

//             <motion.div
//               key={point}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{
//                 duration: 0.5,
//                 delay: index * 0.08
//               }}
//               viewport={{ once: true }}
//               className="group rounded-[32px] bg-white border border-white/50 p-10 shadow-sm hover:shadow-xl transition-all duration-300"
//             >

//               <div className="flex items-start gap-6">

//                 <div className="h-14 w-14 min-w-[56px] rounded-2xl bg-[#FF5B4D] text-white flex items-center justify-center text-2xl font-bold shadow-lg">
//                   ✓
//                 </div>

//                 <div>

//                   <h3 className="text-3xl font-bold leading-tight">
//                     {point}
//                   </h3>

//                   <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
//                     Strengthening this area can significantly improve local visibility, consultation inquiries, and trust signals over time.
//                   </p>

//                 </div>

//               </div>

//             </motion.div>

//           ))}

//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="mt-24 rounded-[40px] bg-black text-white p-12 md:p-16"
//         >

//           <div className="max-w-5xl">

//             <div className="text-sm uppercase tracking-widest text-[#FF5B4D] font-semibold">
//               Additional Insights Available
//             </div>

//             <h3 className="mt-5 text-4xl md:text-5xl font-bold leading-tight">
//               A more detailed visibility breakdown can uncover additional growth opportunities.
//             </h3>

//             <div className="mt-10 grid md:grid-cols-2 gap-6">

//               <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">

//                 <div className="text-2xl font-bold">
//                   Competitor Breakdown
//                 </div>

//                 <p className="mt-4 text-neutral-400 leading-relaxed">
//                   Understand which firms currently dominate local search visibility and where opportunity gaps exist.
//                 </p>

//               </div>

//               <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">

//                 <div className="text-2xl font-bold">
//                   Keyword Opportunities
//                 </div>

//                 <p className="mt-4 text-neutral-400 leading-relaxed">
//                   Identify high-intent legal search terms with strong visibility and consultation potential.
//                 </p>

//               </div>

//               <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">

//                 <div className="text-2xl font-bold">
//                   Google Maps Analysis
//                 </div>

//                 <p className="mt-4 text-neutral-400 leading-relaxed">
//                   Evaluate current Maps visibility and discover opportunities to improve local discoverability.
//                 </p>

//               </div>

//               <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">

//                 <div className="text-2xl font-bold">
//                   Visibility Roadmap
//                 </div>

//                 <p className="mt-4 text-neutral-400 leading-relaxed">
//                   Build a realistic roadmap for improving local search presence while remaining compliant.
//                 </p>

//               </div>

//             </div>

//           </div>

//         </motion.div>

//       </div>

//     </section>
//   );
// }

import { motion } from "framer-motion";

export default function GrowthOpportunities({ report }) {
  return (
    <section className="py-24 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-bold tracking-widest uppercase text-rose-600">
            Practice Growth Strategy
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-neutral-950">
            How to Reclaim Your Local Authority
          </h2>
          <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
            Improving your firm&apos;s visibility is not about aggressive advertising. It is about making sure your practice is easy to find when someone specifically needs a lawyer in your city.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          {report.growth_points.map((point, index) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex gap-6 p-8 rounded-[24px] bg-white border border-neutral-200 shadow-sm hover:border-rose-200 hover:shadow-md transition-all"
            >
              <div className="mt-1 flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 border border-rose-100 group-hover:bg-rose-600 group-hover:text-white transition-colors text-rose-600">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900">{point}</h3>
                <p className="mt-2 text-neutral-600 text-sm leading-relaxed">
                  Establish trust and digital prominence so your firm becomes the clear, authoritative choice for clients in {report.city}.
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
          className="mt-16 rounded-[24px] bg-neutral-950 p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-neutral-800"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-neutral-800 flex items-center justify-center shrink-0">
               <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="text-white font-semibold">100% Compliant with BCI Guidelines</h4>
              <p className="text-sm text-neutral-400 mt-1">
                Our strategies are strictly informational and designed to adhere to Section 36 of the Bar Council Of India Rules[cite: 1153]. We focus on discoverability, not solicitation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}