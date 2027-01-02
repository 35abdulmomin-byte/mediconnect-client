"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  HiBadgeCheck, HiCalendar, HiCash, HiClipboardList, HiClock, HiExclamationCircle, HiUserGroup, HiUsers,
} from "react-icons/hi";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, PageHeader } from "@/components/ui";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Stats = {
  cards: { label: string; value: string | number }[];
  statusDistribution: { name: string; count: number }[];
  monthlyRevenue: { month: string; amount: number }[];
  topDoctors: { _id: string; name: string; specialty: string; consultations: number }[];
  bySpecialty: { name: string; count: number }[];
};

const colors = ["#0f766e", "#f2705a", "#0a4a46", "#5bb5a8", "#f5a597", "#64748b"];

function iconFor(label: string) {
  const l = label.toLowerCase();
  if (l.includes("revenue") || l.includes("paid") || l.includes("earnings")) return HiCash;
  if (l.includes("awaiting payment")) return HiExclamationCircle;
  if (l.includes("approval") || l.includes("pending")) return HiClock;
  if (l.includes("completed")) return HiBadgeCheck;
  if (l.includes("today") || l.includes("upcoming")) return HiCalendar;
  if (l.includes("doctors")) return HiUserGroup;
  if (l.includes("patients")) return HiUsers;
  return HiClipboardList;
}

export default function Overview() {
  const { data: session } = authClient.useSession();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api("/api/stats").then(setStats).catch((e) => toast.error(e.message));
  }, []);

  const name = session?.user.name.split(" ")[0] || "";
  const role = session?.user.role;
  const moneyTitle = role === "patient" ? "Monthly spending (BDT)" : role === "doctor" ? "Monthly earnings (BDT)" : "Monthly revenue (BDT)";

  return (
    <section className="p-4 sm:p-6">
      <PageHeader title={`Welcome back${name ? `, ${name}` : ""}`} subtitle="Here is a quick look at your account." />

      {!stats ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading">
          {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="h-28 animate-pulse rounded-2xl bg-med/10" />)}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.cards.map((c) => {
              const Icon = iconFor(c.label);
              return (
                <Card key={c.label} className="flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-coral text-3xl text-white">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm text-ink/70">{c.label}</p>
                    <p className="truncate text-2xl font-bold text-med-dark">{c.value}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
              <h2 className="mb-4 text-lg font-bold text-med-dark">{moneyTitle}</h2>
              {stats.monthlyRevenue.length === 0 ? (
                <p className="py-16 text-center text-ink/70">No payments yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={stats.monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#0f766e22" />
                    <XAxis dataKey="month" tickLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "#0f766e10" }} />
                    <Bar dataKey="amount" name="Amount" fill="#0f766e" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </Card>

            <Card className="lg:col-span-2">
              <h2 className="mb-4 text-lg font-bold text-med-dark">Appointment status</h2>
              {stats.statusDistribution.length === 0 ? (
                <p className="py-16 text-center text-ink/70">No appointments yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={stats.statusDistribution} dataKey="count" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                      {stats.statusDistribution.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Card>
          </div>

          {role === "admin" && (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Card>
                <h2 className="mb-4 text-lg font-bold text-med-dark">Appointments by specialty</h2>
                {stats.bySpecialty.length === 0 ? (
                  <p className="py-12 text-center text-ink/70">No appointments yet.</p>
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={stats.bySpecialty} layout="vertical" margin={{ left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#0f766e22" />
                      <XAxis type="number" allowDecimals={false} tickLine={false} />
                      <YAxis type="category" dataKey="name" width={110} tickLine={false} />
                      <Tooltip cursor={{ fill: "#0f766e10" }} />
                      <Bar dataKey="count" name="Appointments" fill="#f2705a" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Card>

              <Card>
                <h2 className="mb-4 text-lg font-bold text-med-dark">Busiest doctors</h2>
                {stats.topDoctors.length === 0 ? (
                  <p className="py-12 text-center text-ink/70">No completed consultations yet.</p>
                ) : (
                  <ol className="space-y-3">
                    {stats.topDoctors.map((d, i) => (
                      <li key={d._id} className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-med font-bold text-white">{i + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">{d.name}</span>
                          <span className="block truncate text-sm text-ink/70">{d.specialty}</span>
                        </span>
                        <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-med-dark">{d.consultations} consultations</span>
                      </li>
                    ))}
                  </ol>
                )}
              </Card>
            </div>
          )}
        </>
      )}
    </section>
  );
}