"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { HiAcademicCap, HiBriefcase, HiClock, HiLocationMarker } from "react-icons/hi";
import DoctorAvatar from "@/components/DoctorAvatar";
import type { Doctor } from "@/components/DoctorCard";
import { api } from "@/lib/api";

type Slot = { time: string; available: boolean };

function format12(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export default function DoctorDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [error, setError] = useState("");
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [day, setDay] = useState("");
  const [slotError, setSlotError] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const t = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
    setToday(t);
    setDate(t);
  }, []);

  useEffect(() => {
    api(`/api/doctors/${id}`).then((r) => setDoctor(r.data)).catch((e) => setError(e.message));
  }, [id]);

  useEffect(() => {
    if (!date) return;
    let ignore = false;
    setSlots(null);
    setSlotError("");
    setTime("");
    api(`/api/doctors/${id}/slots?date=${date}`)
      .then((r) => {
        if (ignore) return;
        setSlots(r.data);
        setDay(r.day);
      })
      .catch((e) => {
        if (ignore) return;
        setSlots([]);
        setSlotError(e.message);
      });
    return () => {
      ignore = true;
    };
  }, [id, date]);

  if (error) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-3xl font-bold text-med-dark">{error}</h1>
        <Link href="/doctors" className="mt-5 inline-block rounded-xl bg-med px-6 py-3 font-semibold text-white">Back to doctors</Link>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="mx-auto grid max-w-6xl animate-pulse gap-6 px-4 py-10 lg:grid-cols-3" role="status" aria-label="Loading">
        <div className="h-96 rounded-2xl bg-med/10 lg:col-span-2" />
        <div className="h-96 rounded-2xl bg-med/10" />
      </div>
    );
  }

  const info = [
    { Icon: HiAcademicCap, label: "Qualifications", value: doctor.qualifications },
    { Icon: HiBriefcase, label: "Experience", value: `${doctor.experienceYears} years` },
    { Icon: HiLocationMarker, label: "Chamber", value: doctor.chamberAddress },
    { Icon: HiClock, label: "Visiting hours", value: `${format12(doctor.startTime)} to ${format12(doctor.endTime)}` },
  ];

  return (
    <>
      <section className="bg-med-dark text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-4 py-12">
          <span className="rounded-3xl bg-white/10 p-2"><DoctorAvatar name={doctor.name} image={doctor.image} size={112} /></span>
          <div>
            <span className="rounded-full bg-coral px-3 py-1 text-sm font-semibold">{doctor.specialtyName}</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-4xl font-bold">{doctor.name}</motion.h1>
            <p className="mt-1 text-white/80">{doctor.qualifications}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-med-dark">About the doctor</h2>
          <p className="mt-2 text-ink/80">{doctor.bio}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {info.map(({ Icon, label, value }) => (
              <div key={label} className="flex h-full items-start gap-3 rounded-2xl border border-med/10 bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-xl text-med"><Icon /></span>
                <div>
                  <p className="text-sm text-ink/60">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mb-3 mt-8 text-xl font-bold text-med-dark">Available days</h2>
          <div className="flex flex-wrap gap-2">
            {doctor.availableDays.map((d) => (
              <span key={d} className="rounded-full bg-mint px-4 py-1 font-semibold text-med">{d}</span>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-med/10 bg-white p-6 shadow-lg">
            <p className="text-sm text-ink/60">Consultation fee</p>
            <p className="text-4xl font-bold text-med-dark">{doctor.fee} <span className="text-lg font-semibold">BDT</span></p>
            <p className="mt-1 text-sm text-ink/60">Pay after your consultation is completed.</p>

            <label className="mt-5 block font-semibold">
              Choose a date
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-med/25 px-4 py-3 font-normal outline-none focus:border-med focus:ring-2 focus:ring-coral/50"
              />
            </label>

            <p className="mb-2 mt-5 font-semibold">{day ? `Time slots on ${day}` : "Time slots"}</p>
            {slotError ? (
              <p className="rounded-xl bg-coral/10 p-3 text-sm text-coral">{slotError}</p>
            ) : !slots ? (
              <div className="grid grid-cols-3 gap-2" role="status" aria-label="Loading slots">
                {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="h-10 animate-pulse rounded-lg bg-med/10" />)}
              </div>
            ) : slots.length === 0 ? (
              <p className="rounded-xl bg-mint p-3 text-sm text-med-dark">The doctor does not sit on this day. Please try another date.</p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {slots.map((s) => (
                  <button
                    key={s.time}
                    type="button"
                    disabled={!s.available}
                    onClick={() => setTime(s.time)}
                    aria-pressed={time === s.time}
                    className={`rounded-lg border py-2 text-sm font-semibold transition ${
                      time === s.time
                        ? "border-med bg-med text-white"
                        : s.available
                          ? "border-med/25 hover:border-med hover:bg-mint"
                          : "cursor-not-allowed border-transparent bg-ink/5 text-ink/30 line-through"
                    }`}
                  >
                    {format12(s.time)}
                  </button>
                ))}
              </div>
            )}

            {time ? (
              <Link
                href={`/doctors/${doctor._id}/book?date=${date}&time=${time}`}
                className="mt-5 block rounded-xl bg-coral py-3 text-center font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Continue with {format12(time)}
              </Link>
            ) : (
              <button disabled className="mt-5 w-full cursor-not-allowed rounded-xl bg-ink/10 py-3 font-semibold text-ink/40">
                Select a time slot
              </button>
            )}
          </div>
        </aside>
      </section>
    </>
  );
}