"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiCalendar, HiCheckCircle, HiClock, HiShieldCheck } from "react-icons/hi";
import DoctorAvatar from "@/components/DoctorAvatar";
import type { Doctor } from "@/components/DoctorCard";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const input =
  "w-full rounded-xl border border-med/25 bg-white px-4 py-3 outline-none transition focus:border-med focus:ring-2 focus:ring-coral/50";

function format12(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function BookForm() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();
  const date = params.get("date") || "";
  const time = params.get("time") || "";
  const { data: session, isPending } = authClient.useSession();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    api(`/api/doctors/${id}`).then((r) => setDoctor(r.data)).catch((e) => setError(e.message));
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[0-9+\-\s]{6,20}$/.test(phone.trim())) return toast.error("Enter a valid phone number");
    if (reason.trim().length < 10) return toast.error("Please describe your concern in at least 10 characters");

    setSending(true);
    try {
      await api("/api/appointments", "POST", { doctorId: id, date, time, phone: phone.trim(), reason: reason.trim() });
      toast.success("Appointment request sent");
      setDone(true);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSending(false);
    }
  }

  if (error) return <p className="py-24 text-center text-xl font-bold text-med-dark">{error}</p>;
  if (isPending || !doctor) return <div className="mx-auto h-96 max-w-4xl animate-pulse rounded-2xl bg-med/10 m-10" role="status" aria-label="Loading" />;

  const back = `/doctors/${doctor._id}`;

  if (!session) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-3xl font-bold text-med-dark">Login to book an appointment</h1>
        <Link href="/login" className="mt-5 inline-block rounded-xl bg-med px-6 py-3 font-semibold text-white hover:bg-med-dark">Login</Link>
      </div>
    );
  }
  if (session.user.role !== "patient") {
    return <p className="py-24 text-center text-xl font-bold text-med-dark">Only patients can book appointments.</p>;
  }
  if (!date || !time) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-bold text-med-dark">Please choose a date and time first</h1>
        <Link href={back} className="mt-5 inline-block rounded-xl bg-med px-6 py-3 font-semibold text-white">Choose a time slot</Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <span className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-mint text-5xl text-med"><HiCheckCircle /></span>
        <h1 className="text-3xl font-bold text-med-dark">Request sent</h1>
        <p className="mt-2 text-ink/70">
          {doctor.name} will review your request for {formatDate(date)} at {format12(time)}. You pay only after your consultation is completed.
        </p>
        <Link href="/doctors" className="mt-6 inline-block rounded-xl bg-med px-6 py-3 font-semibold text-white hover:bg-med-dark">Back to doctors</Link>
      </div>
    );
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-8 px-4 py-10 lg:grid-cols-5">
      <form onSubmit={handleSubmit} className="lg:col-span-3">
        <h1 className="text-3xl font-bold text-med-dark">Confirm your appointment</h1>
        <p className="mb-6 mt-1 text-ink/70">Tell the doctor a little about why you are visiting.</p>

        <div className="space-y-4">
          <label className="block font-semibold">Patient name
            <input disabled value={session.user.name} className={`${input} mt-1 font-normal opacity-60`} />
          </label>
          <label className="block font-semibold">Phone number
            <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className={`${input} mt-1 font-normal`} />
          </label>
          <label className="block font-semibold">What is the problem?
            <textarea
              required
              rows={4}
              minLength={10}
              maxLength={500}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="For example: chest pain when climbing stairs for the last two weeks"
              className={`${input} mt-1 font-normal`}
            />
            <span className="text-sm font-normal text-ink/60">{reason.length}/500</span>
          </label>
        </div>

        <p className="mt-4 rounded-xl bg-coral/10 p-3 text-sm text-ink">
          In an emergency, call 999 or go to the nearest hospital. Do not wait for an appointment.
        </p>

        <button disabled={sending} className="mt-5 w-full rounded-xl bg-med py-3 font-semibold text-white transition hover:bg-med-dark disabled:opacity-60">
          {sending ? "Sending request..." : "Send appointment request"}
        </button>
        <Link href={back} className="mt-3 block text-center font-semibold text-med underline">Change date or time</Link>
      </form>

      <aside className="lg:col-span-2">
        <div className="rounded-2xl border border-med/10 bg-white p-6 shadow-lg lg:sticky lg:top-24">
          <div className="flex items-center gap-4">
            <DoctorAvatar name={doctor.name} image={doctor.image} size={64} />
            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold text-med-dark">{doctor.name}</h2>
              <p className="text-sm text-ink/70">{doctor.specialtyName}</p>
            </div>
          </div>

          <ul className="mt-5 space-y-3">
            <li className="flex items-center gap-3"><HiCalendar className="text-xl text-med" /> {formatDate(date)}</li>
            <li className="flex items-center gap-3"><HiClock className="text-xl text-med" /> {format12(time)}</li>
          </ul>

          <div className="mt-5 flex items-end justify-between border-t border-med/10 pt-4">
            <p className="text-sm text-ink/60">Consultation fee</p>
            <p className="text-2xl font-bold text-med-dark">{doctor.fee} <span className="text-base font-semibold">BDT</span></p>
          </div>
          <p className="mt-3 flex items-start gap-2 text-sm text-ink/70">
            <HiShieldCheck className="mt-0.5 shrink-0 text-lg text-med" /> No payment now. You pay after the doctor completes your consultation.
          </p>
        </div>
      </aside>
    </section>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={<div className="m-10 h-96 animate-pulse rounded-2xl bg-med/10" role="status" aria-label="Loading" />}>
      <BookForm />
    </Suspense>
  );
}