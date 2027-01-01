"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DoctorAvatar from "@/components/DoctorAvatar";
import { Card, PageHeader, StatusBadge, btnPrimary, field } from "@/components/ui";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const slotSizes = [10, 15, 20, 30, 45, 60];

const notes: Record<string, string> = {
  none: "Fill in your details and save. An admin will review your profile before patients can see it.",
  pending: "Your profile is waiting for admin approval. You can still edit it.",
  approved: "Your profile is live. Patients can find you and book appointments.",
  rejected: "Your profile was not approved. Update your details and save again to send it for review.",
  suspended: "Your profile is hidden. Please contact the admin.",
};

type Specialty = { _id: string; name: string };

const empty = {
  specialtyId: "", qualifications: "", experienceYears: "", fee: "", bio: "", chamberAddress: "",
  image: "", startTime: "10:00", endTime: "13:00", slotMinutes: "20", availableDays: [] as string[],
};

export default function DoctorProfilePage() {
  const { data: session } = authClient.useSession();
  const [form, setForm] = useState(empty);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [status, setStatus] = useState("none");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api("/api/specialties"), api("/api/doctors/me")])
      .then(([s, d]) => {
        setSpecialties(s.data);
        if (d.data) {
          const p = d.data;
          setStatus(p.status);
          setForm({
            specialtyId: p.specialtyId, qualifications: p.qualifications, experienceYears: String(p.experienceYears),
            fee: String(p.fee), bio: p.bio, chamberAddress: p.chamberAddress, image: p.image || "",
            startTime: p.startTime, endTime: p.endTime, slotMinutes: String(p.slotMinutes), availableDays: p.availableDays,
          });
        }
      })
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  }, []);

  const set = (key: keyof typeof empty, value: string) => setForm({ ...form, [key]: value });
  const toggleDay = (day: string) =>
    setForm({ ...form, availableDays: form.availableDays.includes(day) ? form.availableDays.filter((d) => d !== day) : [...form.availableDays, day] });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.availableDays.length === 0) return toast.error("Choose at least one available day");

    setSaving(true);
    try {
      await api("/api/doctors/me", "PUT", form);
      toast.success(status === "none" ? "Profile saved and sent for review" : "Profile updated");
      const r = await api("/api/doctors/me");
      setStatus(r.data.status);
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="m-6 h-96 max-w-3xl animate-pulse rounded-2xl bg-med/10" role="status" aria-label="Loading" />;

  const label = "block text-sm font-semibold";

  return (
    <section className="p-4 sm:p-6">
      <PageHeader title="My profile" subtitle="This is what patients see when they look for a doctor." />

      <Card className="mb-6 flex max-w-3xl flex-wrap items-center gap-4">
        <DoctorAvatar name={session?.user.name || "Doctor"} image={form.image || session?.user.image || undefined} size={72} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xl font-bold text-med-dark">{session?.user.name}</p>
            {status !== "none" && <StatusBadge status={status} />}
          </div>
          <p className="text-sm text-ink/70">{notes[status]}</p>
        </div>
      </Card>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <Card className="space-y-4">
          <h2 className="text-lg font-bold text-med-dark">Professional details</h2>
          <label className={label}>Specialty
            <select required className={`${field} mt-1 font-normal`} value={form.specialtyId} onChange={(e) => set("specialtyId", e.target.value)}>
              <option value="">Select specialty</option>
              {specialties.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </label>
          <label className={label}>Qualifications
            <input required minLength={3} maxLength={150} placeholder="MBBS, FCPS" className={`${field} mt-1 font-normal`} value={form.qualifications} onChange={(e) => set("qualifications", e.target.value)} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>Experience (years)
              <input required type="number" min="0" max="70" className={`${field} mt-1 font-normal`} value={form.experienceYears} onChange={(e) => set("experienceYears", e.target.value)} />
            </label>
            <label className={label}>Consultation fee (BDT)
              <input required type="number" min="1" max="100000" className={`${field} mt-1 font-normal`} value={form.fee} onChange={(e) => set("fee", e.target.value)} />
            </label>
          </div>
          <label className={label}>About you
            <textarea required rows={4} minLength={20} maxLength={600} className={`${field} mt-1 font-normal`} value={form.bio} onChange={(e) => set("bio", e.target.value)} />
            <span className="text-xs font-normal text-ink/60">{form.bio.length}/600</span>
          </label>
          <label className={label}>Photo link (optional)
            <input type="url" placeholder="https://..." className={`${field} mt-1 font-normal`} value={form.image} onChange={(e) => set("image", e.target.value)} />
          </label>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-bold text-med-dark">Chamber and schedule</h2>
          <label className={label}>Chamber address
            <input required minLength={5} maxLength={200} className={`${field} mt-1 font-normal`} value={form.chamberAddress} onChange={(e) => set("chamberAddress", e.target.value)} />
          </label>

          <div>
            <p className={label}>Available days</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {days.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={form.availableDays.includes(d)}
                  onClick={() => toggleDay(d)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                    form.availableDays.includes(d) ? "border-med bg-med text-white" : "border-med/25 hover:bg-mint"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className={label}>Start time
              <input required type="time" className={`${field} mt-1 font-normal`} value={form.startTime} onChange={(e) => set("startTime", e.target.value)} />
            </label>
            <label className={label}>End time
              <input required type="time" className={`${field} mt-1 font-normal`} value={form.endTime} onChange={(e) => set("endTime", e.target.value)} />
            </label>
            <label className={label}>Minutes per patient
              <select className={`${field} mt-1 font-normal`} value={form.slotMinutes} onChange={(e) => set("slotMinutes", e.target.value)}>
                {slotSizes.map((m) => <option key={m} value={m}>{m} minutes</option>)}
              </select>
            </label>
          </div>
        </Card>

        <button disabled={saving} className={btnPrimary}>{saving ? "Saving..." : "Save profile"}</button>
      </form>
    </section>
  );
}