"use client";

import { motion } from "motion/react";
import { HiBadgeCheck, HiCalendar, HiCreditCard, HiSearch } from "react-icons/hi";
import Reveal from "@/components/Reveal";

const steps = [
  { Icon: HiSearch, title: "Find a doctor", text: "Search by name, specialty or fee." },
  { Icon: HiCalendar, title: "Pick a time slot", text: "Choose a date and a free slot that suits you." },
  { Icon: HiBadgeCheck, title: "Doctor confirms", text: "The doctor accepts your request. No payment yet." },
  { Icon: HiCreditCard, title: "Pay after the visit", text: "Pay the fixed fee once your consultation is completed." },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <Reveal>
        <h2 className="mb-14 text-center text-3xl font-bold text-med-dark">How MediConnect works</h2>
      </Reveal>

      <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 origin-left bg-coral lg:block"
        />
        {steps.map(({ Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.15} className="h-full">
            <div className="relative flex h-full flex-col items-center rounded-2xl bg-white p-6 pt-10 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <motion.span
                whileHover={{ rotate: 8, scale: 1.1 }}
                className="absolute -top-8 flex h-16 w-16 items-center justify-center rounded-full bg-med text-3xl text-white shadow-md"
              >
                <Icon />
              </motion.span>
              <p className="mt-2 text-sm font-semibold text-coral">Step {i + 1}</p>
              <h3 className="text-xl font-bold text-med-dark">{title}</h3>
              <p className="mt-1 text-ink/70">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}