// import { motion } from "framer-motion";

// import {
//   ResponsiveContainer,
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   Tooltip
// } from "recharts";

// const data = [
//   {
//     year: "2020",
//     searches: 100
//   },
//   {
//     year: "2021",
//     searches: 135
//   },
//   {
//     year: "2022",
//     searches: 170
//   },
//   {
//     year: "2023",
//     searches: 210
//   },
//   {
//     year: "2024",
//     searches: 255
//   },
//   {
//     year: "2025",
//     searches: 320
//   },
//   {
//     year: "2026",
//     searches: 400
//   },
//   {
//     year: "2030",
//     searches: 650
//   }
// ];

// export default function SearchGrowthSection() {

//   return (
//     <section className="py-28 bg-black text-white overflow-hidden">

//       <div className="max-w-7xl mx-auto px-6">

//         <div className="grid lg:grid-cols-2 gap-20 items-center">

//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >

//             <div className="text-sm font-semibold tracking-widest uppercase text-[#FF5B4D]">
//               Market Trend Analysis
//             </div>

//             <h2 className="mt-5 text-5xl md:text-6xl font-bold leading-tight">
//               Legal Search Demand In India Has Increased By 300%+
//             </h2>

//             <p className="mt-8 text-xl text-neutral-300 leading-relaxed">
//               Over the past few years, more individuals are relying on Google to discover and evaluate legal representation before making contact.
//             </p>

//             <p className="mt-6 text-xl text-neutral-300 leading-relaxed">
//               Firms establishing strong digital visibility today are likely to benefit disproportionately as search demand continues increasing over the next decade.
//             </p>

//             <div className="mt-12 grid grid-cols-2 gap-6">

//               <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">

//                 <div className="text-sm uppercase tracking-wide text-neutral-500">
//                   Search Growth
//                 </div>

//                 <div className="mt-3 text-5xl font-bold text-[#FF5B4D]">
//                   300%
//                 </div>

//               </div>

//               <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">

//                 <div className="text-sm uppercase tracking-wide text-neutral-500">
//                   Future Outlook
//                 </div>

//                 <div className="mt-3 text-5xl font-bold">
//                   Rising
//                 </div>

//               </div>

//             </div>

//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="rounded-[40px] border border-neutral-800 bg-neutral-950 p-8"
//           >

//             <div className="mb-8">

//               <div className="text-lg font-semibold">
//                 Search Demand Trend
//               </div>

//               <div className="mt-2 text-neutral-400">
//                 Indexed search growth projection
//               </div>

//             </div>

//             <div className="h-[420px]">

//               <ResponsiveContainer width="100%" height="100%">

//                 <AreaChart data={data}>

//                   <defs>

//                     <linearGradient id="colorSearches" x1="0" y1="0" x2="0" y2="1">

//                       <stop
//                         offset="5%"
//                         stopColor="#FF5B4D"
//                         stopOpacity={0.4}
//                       />

//                       <stop
//                         offset="95%"
//                         stopColor="#FF5B4D"
//                         stopOpacity={0}
//                       />

//                     </linearGradient>

//                   </defs>

//                   <XAxis
//                     dataKey="year"
//                     tick={{ fill: "#888" }}
//                     axisLine={false}
//                     tickLine={false}
//                   />

//                   <YAxis
//                     tick={{ fill: "#888" }}
//                     axisLine={false}
//                     tickLine={false}
//                   />

//                   <Tooltip />

//                   <Area
//                     type="monotone"
//                     dataKey="searches"
//                     stroke="#FF5B4D"
//                     strokeWidth={4}
//                     fillOpacity={1}
//                     fill="url(#colorSearches)"
//                   />

//                 </AreaChart>

//               </ResponsiveContainer>

//             </div>

//           </motion.div>

//         </div>

//       </div>

//     </section>
//   );
// }

import { motion } from "framer-motion";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

const data = [
  {
    year: "2020",
    searches: 100
  },
  {
    year: "2021",
    searches: 135
  },
  {
    year: "2022",
    searches: 170
  },
  {
    year: "2023",
    searches: 210
  },
  {
    year: "2024",
    searches: 255
  },
  {
    year: "2025",
    searches: 320
  },
  {
    year: "2026",
    searches: 400
  },
  {
    year: "2030",
    searches: 650
  }
];

export default function SearchGrowthSection() {

  return (
    <section className="py-20 md:py-28 bg-black text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <div className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#FF5B4D]">
              Market Trend Analysis
            </div>

            <h2 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Legal Search Demand In India Has Increased By 300%+
            </h2>

            <p className="mt-6 md:mt-8 text-lg md:text-xl text-neutral-300 leading-relaxed">
              Over the past few years, more individuals are relying on Google to discover and evaluate legal representation before making contact.
            </p>

            <p className="mt-5 text-lg md:text-xl text-neutral-300 leading-relaxed">
              Firms establishing strong digital visibility today are likely to benefit disproportionately as search demand continues increasing over the next decade.
            </p>

            <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">

              <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6 md:p-8">

                <div className="text-xs md:text-sm uppercase tracking-wide text-neutral-500">
                  Search Growth
                </div>

                <div className="mt-3 text-4xl md:text-5xl font-bold text-[#FF5B4D]">
                  300%
                </div>

              </div>

              <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6 md:p-8">

                <div className="text-xs md:text-sm uppercase tracking-wide text-neutral-500">
                  Future Outlook
                </div>

                <div className="mt-3 text-4xl md:text-5xl font-bold">
                  Rising
                </div>

              </div>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[32px] md:rounded-[40px] border border-neutral-800 bg-neutral-950 p-5 sm:p-6 md:p-8"
          >

            <div className="mb-6 md:mb-8">

              <div className="text-base md:text-lg font-semibold">
                Search Demand Trend
              </div>

              <div className="mt-2 text-sm md:text-base text-neutral-400">
                Indexed search growth projection
              </div>

            </div>

            <div className="h-[260px] sm:h-[340px] md:h-[420px]">

              <ResponsiveContainer width="100%" height="100%">

                <AreaChart data={data}>

                  <defs>

                    <linearGradient
                      id="colorSearches"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >

                      <stop
                        offset="5%"
                        stopColor="#FF5B4D"
                        stopOpacity={0.4}
                      />

                      <stop
                        offset="95%"
                        stopColor="#FF5B4D"
                        stopOpacity={0}
                      />

                    </linearGradient>

                  </defs>

                  <XAxis
                    dataKey="year"
                    tick={{ fill: "#888", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{ fill: "#888", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="searches"
                    stroke="#FF5B4D"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorSearches)"
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}