import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <h1 className="max-w-2xl text-4xl font-bold text-med-dark sm:text-6xl">Care that is easy to reach</h1>
      <p className="mt-4 max-w-xl text-lg">Find the right doctor and book your appointment in minutes.</p>
      <Link href="/doctors" className="mt-8 inline-block rounded-xl bg-med px-6 py-3 font-semibold text-white hover:bg-med-dark">
        Find a doctor
      </Link>
    </section>
  );
}