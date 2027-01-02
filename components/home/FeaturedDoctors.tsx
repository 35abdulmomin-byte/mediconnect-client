"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DoctorCard, { Doctor } from "@/components/DoctorCard";
import Reveal from "@/components/Reveal";
import { api } from "@/lib/api";

export default function FeaturedDoctors() {
  const [doctors, setDoctors] = useState<Doctor[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api("/api/doctors?limit=6&sort=experience")
      .then((r) => setDoctors(r.data))
      .catch(() => setFailed(true));
  }, []);

  return (
    <section className="bg-mint/60">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
          <h2 className="text-3xl font-bold text-med-dark">Meet our doctors</h2>
          <p className="mb-10 mt-2 text-ink/70">Experienced specialists you can book today.</p>
        </Reveal>

        {failed ? (
          <p className="py-10 text-center">Could not load doctors right now. Please try again later.</p>
        ) : !doctors ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => <div key={n} className="h-60 animate-pulse rounded-2xl bg-med/10" />)}
          </div>
        ) : doctors.length === 0 ? (
          <p className="py-10 text-center">No doctors are available yet. Please check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d, i) => (
              <Reveal key={d._id} delay={i * 0.08} className="h-full">
                <DoctorCard doctor={d} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/doctors" className="inline-block rounded-xl bg-med px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-med-dark">
            View all doctors
          </Link>
        </div>
      </div>
    </section>
  );
}