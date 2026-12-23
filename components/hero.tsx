"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

const TRACK_PILLS = [
  { label: "AI & Machine Learning", dot: "bg-rose-600", tint: "border-rose-200/80 bg-rose-50/70 text-rose-900" },
  { label: "Robotics & IoT", dot: "bg-amber-600", tint: "border-amber-200/80 bg-amber-50/70 text-amber-900" },
  { label: "VLSI & FPGA Design", dot: "bg-teal-600", tint: "border-teal-200/80 bg-teal-50/70 text-teal-900" },
  { label: "Secure Communication", dot: "bg-sky-600", tint: "border-sky-200/80 bg-sky-50/70 text-sky-900" },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle colorful atmospheric backdrop (no pulsing blobs or random shapes) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft corner color washes */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 55% 50% at 8% 18%, rgba(3, 105, 161, 0.12), transparent 70%),
              radial-gradient(ellipse 45% 45% at 92% 14%, rgba(190, 18, 60, 0.09), transparent 70%),
              radial-gradient(ellipse 50% 45% at 15% 88%, rgba(13, 148, 136, 0.10), transparent 70%),
              radial-gradient(ellipse 45% 45% at 88% 85%, rgba(217, 119, 6, 0.10), transparent 70%)
            `,
          }}
        />
        {/* Crisp architectural dot grid */}
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 40%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-7"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200 shadow-sm text-xs font-semibold tracking-widest uppercase text-slate-700">
              <span className="w-2 h-2 rounded-full bg-rose-600" />
              International Conference 2027
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none text-slate-900">
              ROCV-AI{" "}
              <span className="text-sky-700">2027</span>
            </h1>
            <div className="w-28 h-1 mx-auto mt-5 rounded-full bg-gradient-to-r from-sky-600 via-teal-500 to-amber-500" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-7 mb-11 text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto"
          >
            International Conference on Emerging Trends in
            <br className="hidden sm:inline" />{" "}
            <span className="font-semibold text-amber-700">Robotics</span>,{" "}
            <span className="font-semibold text-sky-700">Communication</span>,{" "}
            <span className="font-semibold text-teal-700">VLSI</span>, and{" "}
            <span className="font-semibold text-rose-700">Artificial Intelligence</span>
          </motion.p>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-col md:flex-row justify-center items-stretch gap-4 md:gap-5 mb-10 max-w-3xl mx-auto"
          >
            <div className="flex-1 flex items-center gap-3.5 bg-white/95 backdrop-blur-sm px-5 py-4 rounded-xl border border-slate-200 border-l-4 border-l-sky-600 shadow-sm text-left">
              <CalendarDays className="w-5 h-5 text-sky-700 flex-shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Conference Date
                </p>
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  6th &amp; 7th Jan, 2027
                </p>
              </div>
            </div>

            <div className="flex-1 flex items-center gap-3.5 bg-white/95 backdrop-blur-sm px-5 py-4 rounded-xl border border-slate-200 border-l-4 border-l-rose-600 shadow-sm text-left">
              <MapPin className="w-5 h-5 text-rose-700 flex-shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Venue
                </p>
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  KLEF Bowrampet Campus, Hyderabad
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="flex flex-col sm:flex-row justify-center gap-3.5 sm:gap-4 max-w-xl mx-auto"
          >
            <Link href="/call-for-papers" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="group w-full sm:w-auto rounded-xl bg-slate-900 hover:bg-sky-700 text-white px-8 py-6 text-sm sm:text-base font-semibold shadow-sm transition-colors duration-200"
              >
                Call for Papers
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </Link>
            <Link href="/registration" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="group w-full sm:w-auto rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 hover:border-slate-400 px-8 py-6 text-sm sm:text-base font-semibold shadow-sm transition-colors duration-200"
              >
                Register Now
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Clean integrated track pills (replaces floating edge icon boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-2.5"
          >
            {TRACK_PILLS.map((track) => (
              <Link
                key={track.label}
                href="/call-for-papers"
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium transition-shadow hover:shadow-sm ${track.tint}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${track.dot}`} />
                {track.label}
              </Link>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </section>
  );
};

export default Hero;
