import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="MediConnect home">
      <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
        <rect width="38" height="38" rx="11" fill="#0f766e" />
        <rect x="16" y="8" width="6" height="22" rx="2" fill="#fff" />
        <rect x="8" y="16" width="22" height="6" rx="2" fill="#fff" />
        <circle cx="30" cy="8" r="4" fill="#f2705a" />
      </svg>
      <span className={`font-display text-2xl font-bold ${light ? "text-white" : "text-med-dark"}`}>
        Medi<span className="text-coral">Connect</span>
      </span>
    </Link>
  );
}