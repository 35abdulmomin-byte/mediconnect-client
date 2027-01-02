"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { api } from "@/lib/api";

type Specialty = { _id: string; name: string; description: string; icon: string };

export default function Specialties() {
  const [items, setItems] = useState<Specialty[] | null>(null);

  useEffect(() => {
    api("/api/specialties")
      .then((r) => setItems(r.data))
      .catch(() => setItems([]));
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <Reveal>
        <h2 className="text-3xl font-bold text-med-dark">Browse by specialty</h2>
        <p className="mb-10 mt-2 text-ink/70">Not sure who to see? Start with the kind of care you need.</p>
      </Reveal>

      {!items ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => <div key={n} className="h-40 animate-pulse rounded-2xl bg-med/10" />)}
        </div>
      ) : items.length === 0 ? (
        <p className="py-10 text-center">Specialties will appear here soon.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <Reveal key={s._id} delay={i * 0.05} className="h-full">
              <Link
                href={`/doctors?specialty=${s._id}`}
                className="group flex h-full flex-col rounded-2xl border border-med/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-med hover:shadow-xl"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-3xl transition group-hover:scale-110 group-hover:bg-coral/15">
                  {s.icon}
                </span>
                <h3 className="mt-4 text-xl font-bold text-med-dark">{s.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-ink/70">{s.description}</p>
                <span className="mt-auto pt-4 text-sm font-semibold text-coral">Find doctors →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}