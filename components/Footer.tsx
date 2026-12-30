"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HiLocationMarker, HiMail, HiPhone } from "react-icons/hi";
import Logo from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Doctors" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
];

const importantPages = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/doctors", label: "Specialties" },
  { href: "/contact", label: "Join as a doctor" },
];

const socials = [
  { href: "https://facebook.com", label: "Facebook", Icon: FaFacebookF },
  { href: "https://instagram.com", label: "Instagram", Icon: FaInstagram },
  { href: "https://x.com", label: "X", Icon: FaXTwitter },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: FaLinkedinIn },
];

const contact = [
  { Icon: HiLocationMarker, text: "Dhaka, Bangladesh" },
  { Icon: HiMail, text: "care@mediconnect.example" },
  { Icon: HiPhone, text: "+880 1700 000000" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast.error("Please enter a valid email");
    toast.success("Thanks for subscribing!");
    setEmail("");
  }

  const heading = "mb-4 text-lg font-semibold text-coral";
  const link = "inline-block text-white/80 transition hover:translate-x-1 hover:text-coral";

  return (
    <footer className="bg-med-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-4 max-w-xs text-white/75">
            Find trusted doctors, book appointments and pay after your consultation, all in one place.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-coral"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className={heading}>Quick links</h3>
          <ul className="space-y-2">
            {quickLinks.map((l) => <li key={l.label}><Link href={l.href} className={link}>{l.label}</Link></li>)}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className={heading}>Important pages</h3>
          <ul className="space-y-2">
            {importantPages.map((l) => <li key={l.label}><Link href={l.href} className={link}>{l.label}</Link></li>)}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className={heading}>Contact</h3>
          <ul className="space-y-2">
            {contact.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-2 text-white/80">
                <Icon className="text-lg text-coral" /> {text}
              </li>
            ))}
          </ul>

          <h3 className="mb-3 mt-6 text-lg font-semibold text-coral">Newsletter</h3>
          <form onSubmit={subscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Your email"
              className="min-w-0 flex-1 rounded-xl bg-white px-3 py-2 text-ink outline-none focus:ring-2 focus:ring-coral"
            />
            <button className="rounded-xl bg-coral px-4 font-semibold text-white transition hover:brightness-110">Subscribe</button>
          </form>
        </div>
      </div>

      <p className="border-t border-white/10 py-5 text-center text-sm text-white/70">
        © {new Date().getFullYear()} MediConnect. All rights reserved.
      </p>
    </footer>
  );
}