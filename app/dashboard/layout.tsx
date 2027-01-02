"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  HiCalendar, HiCreditCard, HiHome, HiLogout, HiMenu, HiSearch, HiUser, HiUserGroup, HiUsers, HiViewGrid, HiX,
} from "react-icons/hi";
import { authClient } from "@/lib/auth-client";

type Item = { href: string; label: string; Icon: React.ComponentType<{ className?: string }> };

const menus: Record<string, Item[]> = {
  patient: [
    { href: "/dashboard/patient", label: "Overview", Icon: HiViewGrid },
    { href: "/dashboard/patient/appointments", label: "My appointments", Icon: HiCalendar },
    { href: "/doctors", label: "Find doctors", Icon: HiSearch },
    { href: "/dashboard/patient/payments", label: "Payments", Icon: HiCreditCard },
  ],
  doctor: [
    { href: "/dashboard/doctor", label: "Overview", Icon: HiViewGrid },
    { href: "/dashboard/doctor/appointments", label: "Appointments", Icon: HiCalendar },
    { href: "/dashboard/doctor/payments", label: "Payments", Icon: HiCreditCard },
    { href: "/dashboard/doctor/profile", label: "My profile", Icon: HiUser },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", Icon: HiViewGrid },
    { href: "/dashboard/admin/doctors", label: "Doctors", Icon: HiUserGroup },
    { href: "/dashboard/admin/users", label: "Users", Icon: HiUsers },
  ],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const role = session?.user.role || "patient";
  const allowed = !!session && pathname.startsWith(`/dashboard/${role}`);

  useEffect(() => {
    if (isPending) return;
    if (!session) router.replace("/login");
    else if (!allowed) router.replace("/unauthorized");
  }, [isPending, session, allowed, router]);

  async function handleLogout() {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Logout failed");
    toast.success("Logged out");
    router.push("/");
  }

  if (isPending || !allowed) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading dashboard">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-med/20 border-t-med" />
      </div>
    );
  }

  const user = session!.user;
  const item = "flex items-center gap-3 rounded-xl px-4 py-2.5 font-semibold transition";

  return (
    <div className="md:flex">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle dashboard menu"
        aria-expanded={open}
        className="flex w-full items-center gap-2 border-b border-med/10 bg-white px-4 py-3 font-semibold text-med md:hidden"
      >
        {open ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />} Dashboard menu
      </button>

      <aside
        className={`${open ? "block" : "hidden"} w-full shrink-0 border-r border-med/10 bg-white md:sticky md:top-[65px] md:block md:h-[calc(100vh-65px)] md:w-64 md:overflow-y-auto`}
      >
        <div className="flex h-full flex-col p-4">
          <div className="mb-5 flex items-center gap-3 rounded-2xl bg-mint p-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-med font-bold text-white">
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt={user.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold text-med-dark">{user.name}</p>
              <span className="rounded-full bg-coral px-2 py-0.5 text-xs font-semibold capitalize text-white">{role}</span>
            </div>
          </div>

          <nav className="space-y-1" aria-label="Dashboard">
            {(menus[role] || []).map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${item} ${active ? "bg-med text-white shadow-sm" : "hover:bg-mint"}`}
                >
                  <Icon className={`text-xl ${active ? "text-white" : "text-med"}`} /> {label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 space-y-1 border-t border-med/10 pt-4 md:mt-auto">
            <Link href="/" className={`${item} hover:bg-mint`}>
              <HiHome className="text-xl text-med" /> Back to website
            </Link>
            <button type="button" onClick={handleLogout} className={`${item} w-full text-coral hover:bg-coral/10`}>
              <HiLogout className="text-xl" /> Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1 bg-mint/40">{children}</div>
    </div>
  );
}