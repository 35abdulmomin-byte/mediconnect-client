"use client";

import { Fragment, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiCash, HiClock, HiCreditCard } from "react-icons/hi";
import type { Appointment } from "@/components/AppointmentList";
import { Card, EmptyState, PageHeader, StatusBadge, btnOutline } from "@/components/ui";
import { api } from "@/lib/api";

type Transaction = {
  _id: string; transactionId: string; appointmentId: string; patientName: string; doctorName: string;
  amount: number; method: string; status: string; createdAt: string; paidAt?: string;
};

export default function PaymentHistory({ role }: { role: "patient" | "doctor" }) {
  const [data, setData] = useState<Transaction[] | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [open, setOpen] = useState("");
  const isDoctor = role === "doctor";

  useEffect(() => {
    api("/api/payments").then((r) => setData(r.data)).catch((e) => toast.error(e.message));
    if (isDoctor) {
      api("/api/appointments").then((r) => setAppointments(r.data)).catch((e) => toast.error(e.message));
    }
  }, [isDoctor]);

  const paid = data?.filter((t) => t.status === "paid") ?? [];
  const total = paid.reduce((sum, t) => sum + t.amount, 0);
  const awaiting = appointments.filter((a) => a.status === "completed" && a.paymentStatus !== "paid");
  const awaitingTotal = awaiting.reduce((sum, a) => sum + a.fee, 0);
  const heads = ["Transaction ID", isDoctor ? "Patient" : "Doctor", "Amount", "Method", "Status", "Details"];

  const stat = (Icon: React.ComponentType, label: string, value: string | number) => (
    <Card className="flex items-center gap-4">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-coral text-3xl text-white"><Icon /></span>
      <div>
        <p className="text-sm text-ink/70">{label}</p>
        <p className="text-2xl font-bold text-med-dark">{value}</p>
      </div>
    </Card>
  );

  return (
    <section className="p-4 sm:p-6">
      <PageHeader
        title={isDoctor ? "Payments and earnings" : "Payment history"}
        subtitle={isDoctor ? "Fees received and consultations waiting for payment." : "Every consultation fee you have paid."}
      />

      <div className={`mb-6 grid gap-4 sm:grid-cols-2 ${isDoctor ? "lg:grid-cols-3" : ""}`}>
        {stat(HiCash, isDoctor ? "Total received" : "Total paid", `${total} BDT`)}
        {stat(HiCreditCard, "Successful payments", paid.length)}
        {isDoctor && stat(HiClock, "Waiting for payment", `${awaitingTotal} BDT`)}
      </div>

      {isDoctor && (
        <div className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-med-dark">Completed consultations awaiting payment ({awaiting.length})</h2>
          {awaiting.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-med/25 bg-white p-6 text-center text-ink/70">
              No completed consultations are waiting for payment.
            </p>
          ) : (
            <ul className="grid gap-3 md:grid-cols-2">
              {awaiting.map((a) => (
                <li key={a._id}>
                  <Card className="flex h-full items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-med-dark">{a.patientName}</p>
                      <p className="truncate text-sm text-ink/70">{a.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{a.fee} BDT</p>
                      <StatusBadge status="awaiting_payment" />
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <h2 className="mb-3 text-xl font-bold text-med-dark">Transactions</h2>
      {!data ? (
        <div className="h-48 animate-pulse rounded-2xl bg-med/10" role="status" aria-label="Loading" />
      ) : data.length === 0 ? (
        <EmptyState Icon={HiCreditCard} title="No payments yet" text="Payments appear here after a consultation is completed and paid." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-med/10 bg-white shadow-sm">
          <table className="w-full min-w-max text-left">
            <thead className="bg-mint text-sm text-med-dark">
              <tr>{heads.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {data.map((t) => (
                <Fragment key={t._id}>
                  <tr className="border-t border-med/10 transition hover:bg-mint/40">
                    <td className="px-4 py-3 font-mono text-sm">{t.transactionId}</td>
                    <td className="px-4 py-3">{isDoctor ? t.patientName : t.doctorName}</td>
                    <td className="px-4 py-3 font-semibold">{t.amount} BDT</td>
                    <td className="px-4 py-3">{t.method}</td>
                    <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                    <td className="px-4 py-3">
                      <button type="button" className={`${btnOutline} !px-4 !py-1.5 text-sm`} onClick={() => setOpen(open === t._id ? "" : t._id)}>
                        {open === t._id ? "Hide" : "View"}
                      </button>
                    </td>
                  </tr>
                  {open === t._id && (
                    <tr className="bg-mint/50">
                      <td colSpan={heads.length} className="px-4 py-3 text-sm">
                        <p>Appointment ID: {t.appointmentId}</p>
                        <p>Started: {new Date(t.createdAt).toLocaleString()}</p>
                        <p>Paid: {t.paidAt ? new Date(t.paidAt).toLocaleString() : "Not paid yet"}</p>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}