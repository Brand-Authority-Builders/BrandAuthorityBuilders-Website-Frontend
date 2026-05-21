import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection({ report }) {
  return (
    <section className="relative py-32 bg-black overflow-hidden text-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1000px] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#FF5B4D_0%,transparent_50%)] opacity-20" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center rounded-full bg-neutral-900 border border-neutral-800 px-4 py-2 text-xs font-bold tracking-widest text-[#FF5B4D] uppercase mb-8">
            Exclusive Practice Growth Analysis
          </div>

          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Take action and stop losing clients to other lawyers in {report.city}.
          </h2>
          
          <p className="mt-6 text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Get a tailored, complimentary analysis covering local visibility gaps, Google Maps architecture, and a realistic roadmap to capturing the clients who are already looking for you.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">

            <Link href="/contact">

              <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FF5B4D] hover:bg-[#ff6b5e] text-white text-lg font-semibold transition-all duration-300 shadow-xl shadow-[#FF5B4D]/20">
                Schedule a Consultation
              </button>

            </Link>

          </div>
          
          <p className="mt-6 text-xs text-neutral-600">
            Strict confidentiality maintained. We partner with a limited number of legal practitioners per geographic area.
          </p>
        </motion.div>
      </div>
    </section>
  );
}