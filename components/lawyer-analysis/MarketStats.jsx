// import { motion } from "framer-motion";

// function formatCurrency(num) {

//   if (num >= 100000) {
//     return `₹${(num / 100000).toFixed(1)}L`;
//   }

//   if (num >= 1000) {
//     return `₹${(num / 1000).toFixed(0)}K`;
//   }

//   return `₹${num}`;
// }

// export default function MarketStats({ report }) {

//   const stats = [
//     {
//       label: "Monthly Searches",
//       value: report.searches.toLocaleString(),
//       suffix: "+"
//     },
//     {
//       label: "Potential Visitors",
//       value: `${report.visitors_min}-${report.visitors_max}`
//     },
//     {
//       label: "Estimated Leads",
//       value: `${report.inquiries_min}-${report.inquiries_max}`
//     },
//     {
//       label: "Estimated Clients",
//       value: `${report.clients_min}-${report.clients_max}`
//     },
//     {
//       label: "Avg Client Value",
//       value: `${formatCurrency(report.avg_client_value_min)} - ${formatCurrency(report.avg_client_value_max)}`
//     },
//     {
//       label: "Revenue Potential",
//       value: `${formatCurrency(report.revenue_min)} - ${formatCurrency(report.revenue_max)}`
//     }
//   ];

//   return (
//     <section className="py-24 bg-white">

//       <div className="max-w-7xl mx-auto px-6">

//         <div className="max-w-3xl">

//           <div className="text-sm font-semibold tracking-widest uppercase text-[#FF5B4D]">
//             Market Opportunity
//           </div>

//           <h2 className="mt-4 text-5xl md:text-6xl font-bold leading-tight">
//             Search Demand & Revenue Potential
//           </h2>

//           <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
//             Most firms underestimate how many high-intent legal searches happen every month in their city.
//           </p>

//         </div>

//         <div className="mt-20 grid md:grid-cols-2 xl:grid-cols-3 gap-8">

//           {stats.map((stat, index) => (

//             <motion.div
//               key={stat.label}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{
//                 duration: 0.5,
//                 delay: index * 0.08
//               }}
//               viewport={{ once: true }}
//               className="group rounded-[32px] border border-neutral-200 bg-white p-10 shadow-sm hover:shadow-xl transition-all duration-300"
//             >

//               <div className="text-sm font-medium text-neutral-500 uppercase tracking-wide">
//                 {stat.label}
//               </div>

//               <div className="mt-6 text-5xl font-bold tracking-tight">
//                 {stat.value}
//                 {stat.suffix}
//               </div>

//             </motion.div>

//           ))}

//         </div>

//       </div>

//     </section>
//   );
// }

import { motion } from "framer-motion";

function formatCurrency(num) {
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`;
  return `₹${num}`;
}

export default function MarketStats({ report }) {
  const stats = [
    { 
      label: "People Searching", 
      value: `${report.searches.toLocaleString()}+`, 
      sub: "Divorce-specific queries per month" 
    },
    { 
      label: "Potential Profile Views", 
      value: `${report.visitors_min}-${report.visitors_max}`, 
      sub: "Locals clicking top search results" 
    },
    { 
      label: "Consultation Requests", 
      value: `${report.inquiries_min}-${report.inquiries_max}`, 
      sub: "Estimated monthly calls & inquiries" 
    },
    { 
      label: "Avg. Retainer Value", 
      value: `${formatCurrency(report.avg_client_value_min)}`, 
      sub: "Estimated base fee per case" 
    }
  ];

  return (
    <section className="py-24 bg-white border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="text-xs font-bold tracking-widest uppercase text-rose-600">
              Local Practice Potential
            </div>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950">
              The Current Client Demand in {report.city}
            </h2>
          </div>
          <div className="text-sm font-medium text-neutral-500 bg-neutral-50 px-4 py-2 rounded-full border border-neutral-200 inline-flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
            Live Search Data
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 rounded-[24px] overflow-hidden">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 hover:bg-neutral-50 transition-colors"
            >
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">
                {stat.label}
              </div>
              <div className="text-4xl md:text-5xl font-extrabold text-neutral-950 tracking-tight">
                {stat.value}
              </div>
              <div className="mt-3 text-sm text-neutral-500 font-medium">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}