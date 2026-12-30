import Link from "next/link";
import { HiBriefcase, HiLocationMarker } from "react-icons/hi";
import DoctorAvatar from "./DoctorAvatar";

export type Doctor = {
  _id: string; name: string; image?: string; specialtyId: string; specialtyName: string;
  qualifications: string; experienceYears: number; fee: number; bio: string; chamberAddress: string;
  availableDays: string[]; startTime: string; endTime: string; slotMinutes: number;
};

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-med/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex gap-4">
        <DoctorAvatar name={doctor.name} image={doctor.image} />
        <div className="min-w-0">
          <span className="rounded-full bg-mint px-3 py-0.5 text-xs font-semibold text-med">{doctor.specialtyName}</span>
          <h3 className="mt-1 truncate text-xl font-bold text-med-dark">{doctor.name}</h3>
          <p className="truncate text-sm text-ink/70">{doctor.qualifications}</p>
        </div>
      </div>

      <ul className="mt-4 space-y-1 text-sm">
        <li className="flex items-center gap-2"><HiBriefcase className="text-lg text-med" /> {doctor.experienceYears} years of experience</li>
        <li className="flex items-center gap-2"><HiLocationMarker className="shrink-0 text-lg text-med" /> <span className="line-clamp-1">{doctor.chamberAddress}</span></li>
      </ul>

      <div className="mt-4 flex items-end justify-between border-t border-med/10 pt-4">
        <div>
          <p className="text-xs text-ink/60">Consultation fee</p>
          <p className="text-xl font-bold text-med-dark">{doctor.fee} <span className="text-sm font-semibold">BDT</span></p>
        </div>
        <Link
          href={`/doctors/${doctor._id}`}
          className="rounded-xl bg-med px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-coral"
        >
          View and book
        </Link>
      </div>
    </article>
  );
}