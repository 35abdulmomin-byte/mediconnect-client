import Link from "next/link";
import StatusPage from "@/components/StatusPage";

export default function NotFound() {
  return (
    <StatusPage code="404" title="Page not found" text="The page you are looking for does not exist or may have been moved.">
      <Link href="/" className="rounded-xl bg-med px-6 py-3 font-semibold text-white hover:bg-med-dark">Back to homepage</Link>
      <Link href="/doctors" className="rounded-xl border border-med px-6 py-3 font-semibold text-med hover:bg-med hover:text-white">Find doctors</Link>
    </StatusPage>
  );
}