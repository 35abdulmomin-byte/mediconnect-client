"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { HiBadgeCheck, HiClock, HiSearch } from "react-icons/hi";

const words = "Find the right doctor and book in minutes".split(" ");
const highlighted = [2, 3];

const container = { show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } };
const word = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const float = (delay: number) => ({
  animate: { y: [0, -12, 0] },
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const, delay },
});

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/doctors?search=${encodeURIComponent(q)}` : "/doctors");
  }

  return (
    <section className="relative overflow-hidden bg-mint">
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-med/10" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-coral/15" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block rounded-full bg-white px-4 py-1 text-sm font-bold uppercase tracking-widest text-med shadow-sm"
          >
            Trusted care, made easy
          </motion.p>

          <motion.h1 variants={container} initial="hidden" animate="show" className="text-4xl font-bold leading-tight text-med-dark sm:text-6xl">
            {words.map((w, i) => (
              <motion.span key={i} variants={word} className={`mr-3 inline-block ${highlighted.includes(i) ? "text-coral" : ""}`}>
                {w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-5 max-w-lg text-lg text-ink/80"
          >
            Compare verified specialists, choose a free time slot and pay only after your consultation is done.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-8 flex max-w-lg gap-2 rounded-2xl bg-white p-2 shadow-lg"
          >
            <div className="relative min-w-0 flex-1">
              <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-ink/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a doctor by name"
                aria-label="Search a doctor by name"
                className="w-full rounded-xl py-3 pl-11 pr-3 outline-none focus:ring-2 focus:ring-coral/50"
              />
            </div>
            <button className="rounded-xl bg-med px-6 font-semibold text-white transition hover:bg-med-dark">Search</button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-med-dark"
          >
            <span className="flex items-center gap-1"><HiBadgeCheck className="text-xl text-med" /> Verified doctors</span>
            <span className="flex items-center gap-1"><HiClock className="text-xl text-med" /> No double booking</span>
            <Link href="/doctors" className="text-coral underline">Browse all doctors</Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto h-[24rem] w-full max-w-md"
          aria-hidden="true"
        >
          <div className="absolute inset-x-8 bottom-0 top-8 rounded-[2.5rem] bg-med" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/doctors/doc-2.svg" alt="" className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-[2.5rem] border-8 border-white object-cover shadow-xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/doctors/doc-3.svg" alt="" className="absolute -left-2 bottom-12 h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/doctors/doc-4.svg" alt="" className="absolute -right-2 bottom-4 h-28 w-28 rounded-full border-4 border-white object-cover shadow-lg" />

          <motion.div {...float(0)} className="absolute -left-4 top-16 rounded-2xl bg-white p-3 shadow-xl">
            <p className="flex items-center gap-2 text-sm font-bold text-med-dark"><HiBadgeCheck className="text-xl text-med" /> Appointment confirmed</p>
            <p className="text-xs text-ink/60">Tomorrow, 10:20 AM</p>
          </motion.div>
          <motion.div {...float(1.4)} className="absolute -right-3 top-28 rounded-2xl bg-coral p-3 text-white shadow-xl">
            <p className="text-xs">Pay after your visit</p>
            <p className="text-lg font-bold">Fixed doctor fee</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}