"use client";

import Link from "next/link";
import StatusPage from "@/components/StatusPage";
import { authClient } from "@/lib/auth-client";

export default function UnauthorizedPage() {
  const { data: session } = authClient.useSession();

  return (
    <StatusPage code="403" title="You do not have access" text="This page is not available for your account. If you think this is a mistake, please contact us.">
      <Link href="/" className="rounded-xl bg-med px-6 py-3 font-semibold text-white hover:bg-med-dark">Back to homepage</Link>
      {session ? (
        <Link href={`/dashboard/${session.user.role || "patient"}`} className="rounded-xl border border-med px-6 py-3 font-semibold text-med hover:bg-med hover:text-white">
          Go to my dashboard
        </Link>
      ) : (
        <Link href="/login" className="rounded-xl border border-med px-6 py-3 font-semibold text-med hover:bg-med hover:text-white">Login</Link>
      )}
    </StatusPage>
  );
}