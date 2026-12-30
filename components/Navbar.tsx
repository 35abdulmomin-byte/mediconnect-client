"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HiMenu, HiX } from "react-icons/hi";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Doctors" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-med/10 bg-sand/85 shadow-sm backdrop-blur-md" : "border-transparent bg-sand"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="relative px-1 py-2 font-semibold transition hover:text-med">
              {label}
              {isActive(href) && (
                <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-coral" />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden gap-3 md:flex">
          <Link href="/login" className="rounded-xl border border-med px-4 py-2 font-semibold text-med transition hover:bg-med hover:text-white">
            Login
          </Link>
          <Link href="/register" className="rounded-xl bg-med px-4 py-2 font-semibold text-white transition hover:bg-med-dark">
            Register
          </Link>
        </div>

        <button type="button" onClick={() => setOpen(!open)} className="text-3xl text-med md:hidden" aria-label="Toggle menu" aria-expanded={open}>
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-4">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2 font-semibold ${isActive(href) ? "bg-mint text-med-dark" : ""}`}
                >
                  {label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-med/10 pt-3">
                <Link href="/login" onClick={() => setOpen(false)} className="rounded-xl border border-med px-4 py-2 text-center font-semibold text-med">Login</Link>
                <Link href="/register" onClick={() => setOpen(false)} className="rounded-xl bg-med px-4 py-2 text-center font-semibold text-white">Register</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}