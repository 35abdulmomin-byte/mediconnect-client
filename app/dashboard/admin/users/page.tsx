"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiSearch, HiUsers } from "react-icons/hi";
import DoctorAvatar from "@/components/DoctorAvatar";
import { EmptyState, PageHeader, StatusBadge, btnDanger, btnOutline, field } from "@/components/ui";
import { api } from "@/lib/api";

type User = { _id: string; name: string; email: string; image?: string; role: string; status?: string };

export default function AdminUsersPage() {
  const [role, setRole] = useState<"patient" | "doctor">("patient");
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[] | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;
    setUsers(null);
    const timer = setTimeout(() => {
      api(`/api/admin/users?role=${role}&search=${encodeURIComponent(search)}`)
        .then((r) => !ignore && setUsers(r.data))
        .catch((e) => toast.error(e.message));
    }, 300);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [role, search, reload]);

  async function change(id: string, path: string, body: unknown, question: string) {
    if (!window.confirm(question)) return;
    try {
      await api(`/api/admin/users/${id}/${path}`, "PATCH", body);
      toast.success("Updated");
      setReload((n) => n + 1);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  const heads = ["Name", "Email", "Status", "Actions"];

  return (
    <section className="p-4 sm:p-6">
      <PageHeader title="Users" subtitle="Make a patient a doctor, or deactivate an account." />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        {(["patient", "doctor"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            aria-pressed={role === r}
            className={`rounded-full px-5 py-1.5 text-sm font-semibold capitalize transition ${role === r ? "bg-med text-white" : "bg-white hover:bg-mint"}`}
          >
            {r}s
          </button>
        ))}
        <div className="relative w-full max-w-xs">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-ink/50" />
          <input placeholder="Search by name or email" aria-label="Search by name or email" className={`${field} pl-11`} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {!users ? (
        <div className="h-48 animate-pulse rounded-2xl bg-med/10" role="status" aria-label="Loading" />
      ) : users.length === 0 ? (
        <EmptyState Icon={HiUsers} title="No users found" text="Try a different search." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-med/10 bg-white shadow-sm">
          <table className="w-full min-w-max text-left">
            <thead className="bg-mint text-sm text-med-dark">
              <tr>{heads.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const inactive = u.status === "inactive";
                return (
                  <tr key={u._id} className="border-t border-med/10 transition hover:bg-mint/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <DoctorAvatar name={u.name} image={u.image} size={40} />
                        <span className="font-semibold">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{u.email}</td>
                    <td className="px-4 py-3"><StatusBadge status={inactive ? "inactive" : "active"} /></td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {role === "patient" ? (
                          <>
                            <button type="button" className={`${btnOutline} !px-4 !py-1.5 text-sm`} onClick={() => change(u._id, "role", { role: "doctor" }, `Make ${u.name} a doctor?`)}>Make doctor</button>
                            <button type="button" className={btnDanger} onClick={() => change(u._id, "role", { role: "admin" }, `Make ${u.name} an admin?`)}>Make admin</button>
                          </>
                        ) : (
                          <button type="button" className={`${btnOutline} !px-4 !py-1.5 text-sm`} onClick={() => change(u._id, "role", { role: "patient" }, `Change ${u.name} back to a patient? Their profile will be hidden.`)}>
                            Make patient
                          </button>
                        )}
                        <button
                          type="button"
                          className={inactive ? `${btnOutline} !px-4 !py-1.5 text-sm` : btnDanger}
                          onClick={() => change(u._id, "status", { status: inactive ? "active" : "inactive" }, `${inactive ? "Activate" : "Deactivate"} ${u.name}?`)}
                        >
                          {inactive ? "Activate" : "Deactivate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}