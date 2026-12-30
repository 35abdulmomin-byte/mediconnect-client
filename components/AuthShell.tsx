"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { HiCheckCircle, HiEye, HiEyeOff } from "react-icons/hi";

export const authInput =
  "w-full rounded-xl border border-med/25 bg-white px-4 py-3 outline-none transition focus:border-med focus:ring-2 focus:ring-coral/50";

const perks = ["Search doctors by specialty", "Book a time slot in minutes", "Pay only after your consultation"];

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-2 lg:py-12">
      <div className="relative hidden min-h-[34rem] overflow-hidden rounded-3xl bg-med-dark text-white lg:block">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-coral/30 blur-2xl" />
        <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-med/60 blur-2xl" />
        <div className="relative flex h-full flex-col justify-end p-8">
          <p className="text-3xl font-bold leading-snug">Your health, simply organised.</p>
          <ul className="mt-5 space-y-2">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2 text-white/90">
                <HiCheckCircle className="text-xl text-coral" /> {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center py-6"
      >
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-med-dark">{title}</h1>
          <p className="mb-7 mt-2 text-ink/70">{subtitle}</p>
          {children}
        </div>
      </motion.div>
    </section>
  );
}

export function PasswordInput({
  value,
  onChange,
  autoComplete,
}: {
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        required
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder="Password"
        aria-label="Password"
        className={`${authInput} pr-12`}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-ink/60 hover:text-med"
      >
        {show ? <HiEyeOff /> : <HiEye />}
      </button>
    </div>
  );
}