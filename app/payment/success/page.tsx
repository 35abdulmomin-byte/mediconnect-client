"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { HiCheckCircle, HiExclamationCircle } from "react-icons/hi";
import { api } from "@/lib/api";

function Result() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState<"checking" | "paid" | "failed">("checking");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/api/payments/confirm", "POST", { sessionId })
      .then(() => setState("paid"))
      .catch((e) => {
        setMessage(e.message);
        setState("failed");
      });
  }, [sessionId]);

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      {state === "checking" && (
        <>
          <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-med/20 border-t-med" role="status" aria-label="Verifying payment" />
          <h1 className="text-2xl font-bold text-med-dark">Verifying your payment...</h1>
        </>
      )}
      {state === "paid" && (
        <>
          <span className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-mint text-5xl text-med"><HiCheckCircle /></span>
          <h1 className="text-3xl font-bold text-med-dark">Payment successful</h1>
          <p className="mt-2 text-ink/70">Thank you. Your consultation fee has been paid.</p>
        </>
      )}
      {state === "failed" && (
        <>
          <span className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-coral/10 text-5xl text-coral"><HiExclamationCircle /></span>
          <h1 className="text-3xl font-bold text-med-dark">We could not verify the payment</h1>
          <p className="mt-2 text-ink/70">{message}. If money was taken, it will appear in your history shortly.</p>
        </>
      )}
      <Link href="/dashboard/patient/payments" className="mt-8 inline-block rounded-xl bg-med px-6 py-3 font-semibold text-white hover:bg-med-dark">
        View payment history
      </Link>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="m-10 h-60 animate-pulse rounded-2xl bg-med/10" role="status" aria-label="Loading" />}>
      <Result />
    </Suspense>
  );
}