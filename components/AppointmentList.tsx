"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiCalendar, HiClock, HiPhone } from "react-icons/hi";
import DoctorAvatar from "@/components/DoctorAvatar";
import { Card, EmptyState, ListSkeleton, PageHeader, StatusBadge, btnDanger, btnPrimary, field } from "@/components/ui";
import { api } from "@/lib/api";

export type Appointment = {
  _id: string; doctorId: string; doctorName: string; doctorImage?: string; specialtyName: string;
  patientName: string; phone: string; reason: string; date: string; time: string; fee: number;
  status: string; paymentStatus: string; doctorNotes?: string;
};

const steps = [
  ["pending", "Requested"],
  ["confirmed", "Confirmed"],
  ["in_consultation", "Consultation"],
  ["completed", "Completed"],
];

const groups: Record<string, string[]> = {
  pending: ["pending"],
  upcoming: ["confirmed", "in_consultation"],
  completed: ["completed"],
  closed: ["rejected", "cancelled"],
};

const tabs = [
  ["all", "All"],
  ["pending", "Pending"],
  ["upcoming", "Upcoming"],
  ["completed", "Completed"],
  ["closed", "Closed"],
];

function format12(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

function Progress({ status }: { status: string }) {
  const index = steps.findIndex(([key]) => key === status);
  if (index < 0) return null;

  return (
    <ol className="mt-4 flex items-center" aria-label="Appointment progress">
      {steps.map(([key, label], i) => (
        <li key={key} className="flex flex-1 items-center last:flex-none">
          <span className="flex flex-col items-center gap-1">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                i <= index ? "bg-med text-white" : "bg-med/10 text-ink/50"
              } ${i === index ? "ring-4 ring-coral/40" : ""}`}
            >
              {i < index ? "✓" : i + 1}
            </span>
            <span className={`hidden text-xs sm:block ${i <= index ? "font-semibold text-med" : "text-ink/50"}`}>{label}</span>
          </span>
          {i < steps.length - 1 && <span className={`mx-1 h-0.5 flex-1 ${i < index ? "bg-med" : "bg-med/15"}`} />}
        </li>
      ))}
    </ol>
  );
}

export default function AppointmentList({ role }: { role: "patient" | "doctor" }) {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [tab, setTab] = useState("all");
  const [noteFor, setNoteFor] = useState("");
  const [notes, setNotes] = useState("");
  const isDoctor = role === "doctor";

  async function load() {
    try {
      const r = await api("/api/appointments");
      setItems(r.data);
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function update(id: string, path: string, body: unknown, question?: string) {
    if (question && !window.confirm(question)) return;
    setBusy(id);
    try {
      await api(`/api/appointments/${id}/${path}`, "PATCH", body);
      toast.success("Appointment updated");
      setNoteFor("");
      setNotes("");
      await load();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setBusy("");
    }
  }

  async function pay(id: string) {
    setBusy(id);
    try {
      const r = await api("/api/payments/checkout", "POST", { appointmentId: id });
      window.location.assign(r.url);
    } catch (error) {
      toast.error((error as Error).message);
      setBusy("");
    }
  }

  const list = tab === "all" ? items : items.filter((a) => groups[tab].includes(a.status));
  const count = (key: string) => (key === "all" ? items.length : items.filter((a) => groups[key].includes(a.status)).length);

  return (
    <section className="p-4 sm:p-6">
      <PageHeader
        title={isDoctor ? "Appointments" : "My appointments"}
        subtitle={isDoctor ? "Review requests and run your consultations." : "Track your requests and consultations."}
      >
        {!isDoctor && <Link href="/doctors" className={btnPrimary}>Book a new appointment</Link>}
      </PageHeader>

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tab === key ? "bg-med text-white" : "bg-white hover:bg-mint"}`}
          >
            {label} <span className="opacity-70">({count(key)})</span>
          </button>
        ))}
      </div>

      {loading ? (
        <ListSkeleton />
      ) : list.length === 0 ? (
        <EmptyState
          Icon={HiCalendar}
          title="No appointments here"
          text={isDoctor ? "New requests from patients will appear here." : "Find a doctor and book your first appointment."}
        />
      ) : (
        <ul className="space-y-4">
          {list.map((a) => {
            const awaiting = a.status === "completed" && a.paymentStatus !== "paid";
            return (
              <li key={a._id}>
                <Card className="transition hover:shadow-md">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <DoctorAvatar name={isDoctor ? a.patientName : a.doctorName} image={isDoctor ? undefined : a.doctorImage} size={56} />
                      <div>
                        <h2 className="text-lg font-bold text-med-dark">{isDoctor ? a.patientName : a.doctorName}</h2>
                        <p className="text-sm text-ink/70">{isDoctor ? "Patient" : a.specialtyName}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge status={a.status} />
                      {a.status === "completed" && <StatusBadge status={awaiting ? "awaiting_payment" : a.paymentStatus} />}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <p className="flex items-center gap-2"><HiCalendar className="text-lg text-med" /> {formatDate(a.date)}</p>
                    <p className="flex items-center gap-2"><HiClock className="text-lg text-med" /> {format12(a.time)}</p>
                    {isDoctor && <p className="flex items-center gap-2"><HiPhone className="text-lg text-med" /> {a.phone}</p>}
                    <p className="font-bold text-med-dark">{a.fee} BDT</p>
                  </div>

                  <p className="mt-3 rounded-xl bg-mint/60 p-3 text-sm"><b>Concern:</b> {a.reason}</p>
                  {a.doctorNotes && <p className="mt-2 rounded-xl bg-coral/10 p-3 text-sm"><b>Doctor&apos;s notes:</b> {a.doctorNotes}</p>}

                  <Progress status={a.status} />

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {!isDoctor && a.status === "pending" && (
                      <button type="button" disabled={busy === a._id} onClick={() => update(a._id, "cancel", undefined, "Cancel this appointment request?")} className={btnDanger}>
                        Cancel request
                      </button>
                    )}
                    {!isDoctor && awaiting && (
                      <button type="button" disabled={busy === a._id} onClick={() => pay(a._id)} className={btnPrimary}>
                        {busy === a._id ? "Opening payment..." : `Pay ${a.fee} BDT`}
                      </button>
                    )}

                    {isDoctor && a.status === "pending" && (
                      <>
                        <button type="button" disabled={busy === a._id} onClick={() => update(a._id, "status", { status: "confirmed" }, "Accept this appointment?")} className={btnPrimary}>Accept</button>
                        <button type="button" disabled={busy === a._id} onClick={() => update(a._id, "status", { status: "rejected" }, "Reject this appointment?")} className={btnDanger}>Reject</button>
                      </>
                    )}
                    {isDoctor && a.status === "confirmed" && (
                      <button type="button" disabled={busy === a._id} onClick={() => update(a._id, "status", { status: "in_consultation" }, "Start the consultation now?")} className={btnPrimary}>
                        Start consultation
                      </button>
                    )}
                    {isDoctor && a.status === "in_consultation" && noteFor !== a._id && (
                      <button type="button" onClick={() => { setNoteFor(a._id); setNotes(""); }} className={btnPrimary}>Complete consultation</button>
                    )}
                  </div>

                  {isDoctor && noteFor === a._id && (
                    <div className="mt-4 space-y-3 rounded-xl border border-med/15 p-4">
                      <label className="block text-sm font-semibold">
                        Notes for the patient (optional)
                        <textarea rows={3} maxLength={1000} value={notes} onChange={(e) => setNotes(e.target.value)} className={`${field} mt-1 font-normal`} placeholder="Advice, medicines or follow up" />
                      </label>
                      <div className="flex gap-3">
                        <button type="button" disabled={busy === a._id} onClick={() => update(a._id, "status", { status: "completed", notes })} className={btnPrimary}>
                          {busy === a._id ? "Saving..." : "Mark as completed"}
                        </button>
                        <button type="button" onClick={() => setNoteFor("")} className="px-3 font-semibold text-med underline">Cancel</button>
                      </div>
                    </div>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}