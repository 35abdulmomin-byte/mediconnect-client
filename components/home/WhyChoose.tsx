"use client";

import { motion } from "motion/react";
import { HiCalendar, HiCreditCard, HiLightningBolt, HiShieldCheck, HiSparkles } from "react-icons/hi";
import Reveal from "@/components/Reveal";

const reasons = [
  { Icon: HiShieldCheck, title: "Verified doctors", text: "Every profile is reviewed and approved by our admin team." },
  { Icon: HiCalendar, title: "No double booking", text: "A time slot is locked the moment it is booked, so your visit is safe." },
  { Icon: HiCreditCard, title: "Pay after consultation", text: "No advance payment. The fixed fee is paid once your visit is completed." },
  { Icon: HiLightningBolt, title: "Quick and simple", text: "Find a doctor and send a request in just a few clicks." },
  { Icon: HiSparkles, title: "Smart assistant", text: "Describe how you feel and get pointed to the right specialty. It never diagnoses." },
];

export default function WhyChoose() {
  return (
    <section className="bg-med-dark text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto h-96 w-full max-w-md" aria-hidden="true">
            <div className="absolute inset-4 rounded-[3rem] bg-white/10" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/doctors/doc-1.svg" alt="" className="absolute left-2 top-4 h-44 w-44 rounded-3xl border-4 border-white object-cover shadow-xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/doctors/doc-6.svg" alt="" className="absolute right-2 top-16 h-48 w-48 rounded-3xl border-4 border-white object-cover shadow-xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/doctors/doc-5.svg" alt="" className="absolute bottom-4 left-16 h-40 w-40 rounded-3xl border-4 border-white object-cover shadow-xl" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 right-4 rounded-2xl bg-coral p-3 shadow-lg"
            >
              <p className="text-xs">Your time matters</p>
              <p className="text-lg font-bold">Pick your own slot</p>
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="mb-8 text-3xl font-bold">Why choose MediConnect?</h2>
          </Reveal>
          <ul className="space-y-5">
            {reasons.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-coral text-2xl text-white">
                    <Icon />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="text-white/75">{text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}