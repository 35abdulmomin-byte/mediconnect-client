import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function DoctorCTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-med px-6 py-14 text-center text-white sm:px-12">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-coral/40" />
          <div className="relative">
            <div className="mb-5 flex justify-center -space-x-3" aria-hidden="true">
              {[7, 8, 4].map((n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={n} src={`/doctors/doc-${n}.svg`} alt="" className="h-16 w-16 rounded-full border-4 border-med object-cover" />
              ))}
            </div>
            <h2 className="text-3xl font-bold sm:text-4xl">Are you a doctor?</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">
              Join MediConnect to set your own schedule and fee, and receive appointment requests from patients.
            </p>
            <Link href="/contact" className="mt-8 inline-block rounded-xl bg-coral px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110">
              Join as a doctor
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}