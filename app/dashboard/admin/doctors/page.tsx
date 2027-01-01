"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiUserGroup } from "react-icons/hi";
import DoctorAvatar from "@/components/DoctorAvatar";
import { Card, EmptyState, ListSkeleton, PageHeader, StatusBadge, btnDanger, btnPrimary } from "@/components/ui";
import { api } from "@/lib/api";

type Item = {
  _id: string; name: string; image?: string; specialtyName: string; qualifications: string; experienceYears: number;
  fee: number; chamberAddress: string; bio: string; status: string; availableDays: string[]; startTime: string; endTime: string;
};

const tabs = [
  ["pending", "Pending"],
  ["approved", "Approved"],
  ["rejected", "Rejected"],
  ["suspended", "Suspended"],
  ["all", "All"],
];

export default function AdminDoctorsPage() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [tab, setTab] = useState("pending");
  const [busy, setBusy] = useState("");

  async function load() {
    try {
      const r = await api("/api/doctors/admin/list");
      setItems(r.data);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function change(d: Item, status: string, question: string) {
    if (!window.confirm(question)) return;
    setBusy(d._id);
    try {
      await api(`/api/doctors/admin/${d._id}/status`, "PATCH", { status });
      toast.success("Doctor updated");
      await load();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setBusy("");
    }
  }

  const list = (items || []).filter((d) => tab === "all" || d.status === tab);
  const count = (key: string) => (items || []).filter((d) => key === "all" || d.status === key).length;

  return (
    <section className="p-4 sm:p-6">
      <PageHeader title="Doctors" subtitle="Approve profiles before patients can see them." />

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

      {!items ? (
        <ListSkeleton />
      ) : list.length === 0 ? (
        <EmptyState Icon={HiUserGroup} title="No doctors here" text="Profiles submitted by doctors will appear here." />
      ) : (
        <ul className="space-y-4">
          {list.map((d) => (
            <li key={d._id}>
              <Card className="transition hover:shadow-md">
                <div className="flex flex-wrap items-start gap-4">
                  <DoctorAvatar name={d.name} image={d.image} size={72} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-bold text-med-dark">{d.name}</h2>
                      <StatusBadge status={d.status} />
                    </div>
                    <p className="text-sm text-ink/70">{d.specialtyName}, {d.qualifications}, {d.experienceYears} years</p>
                    <p className="mt-1 text-sm">Fee {d.fee} BDT, {d.startTime} to {d.endTime} on {d.availableDays.join(", ")}</p>
                    <p className="text-sm text-ink/70">{d.chamberAddress}</p>
                  </div>
                </div>
                <p className="mt-3 rounded-xl bg-mint/60 p-3 text-sm">{d.bio}</p>

                <div className="mt-4 flex flex-wrap gap-3">
                  {d.status !== "approved" && (
                    <button type="button" disabled={busy === d._id} onClick={() => change(d, "approved", `Approve ${d.name}?`)} className={btnPrimary}>
                      {d.status === "pending" ? "Approve" : "Approve again"}
                    </button>
                  )}
                  {d.status === "pending" && (
                    <button type="button" disabled={busy === d._id} onClick={() => change(d, "rejected", `Reject ${d.name}?`)} className={btnDanger}>Reject</button>
                  )}
                  {d.status === "approved" && (
                    <button type="button" disabled={busy === d._id} onClick={() => change(d, "suspended", `Suspend ${d.name}? They will disappear from the doctor list.`)} className={btnDanger}>
                      Suspend
                    </button>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}