"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { HiSearch, HiX } from "react-icons/hi";
import DoctorCard, { Doctor } from "@/components/DoctorCard";
import { api } from "@/lib/api";

const input =
  "w-full rounded-xl border border-med/25 bg-white px-4 py-3 outline-none transition focus:border-med focus:ring-2 focus:ring-coral/50";
const initial = { search: "", specialty: "", minFee: "", maxFee: "", sort: "" };
const sortLabels: Record<string, string> = {
  fee_asc: "Fee: low to high",
  fee_desc: "Fee: high to low",
  experience: "Most experienced",
};

type Specialty = { _id: string; name: string; icon: string };

export default function DoctorsPage() {
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<{ data: Doctor[]; total: number; totalPages: number }>({ data: [], total: 0, totalPages: 0 });
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [loading, setLoading] = useState(true);

  // Home page থেকে আসা search বা specialty ঠিকানা থেকে পড়া হয়
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const search = params.get("search") || "";
    const specialty = params.get("specialty") || "";
    if (search || specialty) setFilters((f) => ({ ...f, search, specialty }));
  }, []);

  useEffect(() => {
    api("/api/specialties").then((r) => setSpecialties(r.data)).catch(() => toast.error("Could not load specialties"));
  }, []);

  useEffect(() => {
    let ignore = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const r = await api(`/api/doctors?${new URLSearchParams({ ...filters, page: String(page) })}`);
        if (!ignore) setResult(r);
      } catch (error) {
        if (!ignore) toast.error((error as Error).message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 300);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [filters, page]);

  function change(key: keyof typeof initial, value: string) {
    setFilters({ ...filters, [key]: value });
    setPage(1);
  }

  function goTo(next: number) {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const reset = () => {
    setFilters(initial);
    setPage(1);
  };

  const specialtyName = specialties.find((s) => s._id === filters.specialty)?.name;
  const chips = [
    filters.search && { label: `Search: ${filters.search}`, clear: () => change("search", "") },
    filters.specialty && { label: specialtyName || "Specialty", clear: () => change("specialty", "") },
    filters.minFee && { label: `From ${filters.minFee} BDT`, clear: () => change("minFee", "") },
    filters.maxFee && { label: `Up to ${filters.maxFee} BDT`, clear: () => change("maxFee", "") },
    filters.sort && { label: sortLabels[filters.sort], clear: () => change("sort", "") },
  ].filter(Boolean) as { label: string; clear: () => void }[];

  const first = Math.max(1, Math.min(page - 2, result.totalPages - 4));
  const pages = Array.from({ length: Math.min(5, result.totalPages) }, (_, i) => first + i);
  const chip = (active: boolean) =>
    `flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
      active ? "border-med bg-med text-white" : "border-med/20 bg-white hover:border-med hover:bg-mint"
    }`;

  return (
    <>
      <section className="bg-med-dark text-white">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-14">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl">
            Find the right doctor
          </motion.h1>
          <p className="mt-3 max-w-xl text-white/80">Compare specialists, check their fees and pick a time that suits you.</p>
          <p className="mt-4 inline-block rounded-full bg-coral px-4 py-1 font-semibold">
            {result.total} {result.total === 1 ? "doctor" : "doctors"} available
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="-mt-16 mb-6 rounded-2xl border border-med/10 bg-white p-4 shadow-lg">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative lg:col-span-2">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-ink/50" />
              <input
                placeholder="Search by doctor name"
                aria-label="Search by doctor name"
                className={`${input} pl-11`}
                value={filters.search}
                onChange={(e) => change("search", e.target.value)}
              />
            </div>
            <input type="number" min="0" placeholder="Min fee" aria-label="Minimum fee" className={input} value={filters.minFee} onChange={(e) => change("minFee", e.target.value)} />
            <input type="number" min="0" placeholder="Max fee" aria-label="Maximum fee" className={input} value={filters.maxFee} onChange={(e) => change("maxFee", e.target.value)} />
            <select aria-label="Sort" className={input} value={filters.sort} onChange={(e) => change("sort", e.target.value)}>
              <option value="">Newest first</option>
              <option value="fee_asc">Fee: low to high</option>
              <option value="fee_desc">Fee: high to low</option>
              <option value="experience">Most experienced</option>
            </select>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Specialties">
            <button type="button" onClick={() => change("specialty", "")} className={chip(!filters.specialty)}>All specialties</button>
            {specialties.map((s) => (
              <button key={s._id} type="button" onClick={() => change("specialty", s._id)} className={chip(filters.specialty === s._id)}>
                <span aria-hidden="true">{s.icon}</span> {s.name}
              </button>
            ))}
          </div>

          {chips.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={c.clear}
                  className="flex items-center gap-1 rounded-full bg-mint px-3 py-1 text-sm font-medium text-med transition hover:bg-coral/10 hover:text-coral"
                >
                  {c.label} <HiX />
                </button>
              ))}
              <button type="button" onClick={reset} className="px-2 text-sm font-semibold text-coral underline">Clear filters</button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="h-60 animate-pulse rounded-2xl bg-med/10" />)}
          </div>
        ) : result.data.length === 0 ? (
          <div className="py-20 text-center">
            <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-mint text-3xl text-med"><HiSearch /></span>
            <h2 className="text-2xl font-bold text-med-dark">No doctors found</h2>
            <p className="mt-1 text-ink/70">Try a different search or clear your filters.</p>
            <button type="button" onClick={reset} className="mt-5 rounded-xl bg-med px-6 py-2 font-semibold text-white hover:bg-med-dark">Clear filters</button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.data.map((doctor, i) => (
              <motion.div key={doctor._id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.4 }} className="h-full">
                <DoctorCard doctor={doctor} />
              </motion.div>
            ))}
          </div>
        )}

        {result.totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button type="button" disabled={page === 1} onClick={() => goTo(page - 1)} className="rounded-lg border border-med/30 px-4 py-2 font-medium disabled:opacity-40">Previous</button>
            {pages.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goTo(n)}
                aria-current={n === page ? "page" : undefined}
                className={`h-10 w-10 rounded-lg font-semibold ${n === page ? "bg-med text-white" : "border border-med/30 hover:bg-mint"}`}
              >
                {n}
              </button>
            ))}
            <button type="button" disabled={page >= result.totalPages} onClick={() => goTo(page + 1)} className="rounded-lg border border-med/30 px-4 py-2 font-medium disabled:opacity-40">Next</button>
          </nav>
        )}
      </section>
    </>
  );
}