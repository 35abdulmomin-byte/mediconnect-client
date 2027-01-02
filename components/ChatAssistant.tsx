"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { HiChatAlt2, HiExclamation, HiX } from "react-icons/hi";
import { api } from "@/lib/api";

type Message = { role: "user" | "assistant"; text: string };

const greeting =
  "Hi! I am MediConnect Assistant. Tell me what you are feeling and for how long, and I will suggest the right type of doctor from our list. I cannot diagnose or prescribe.";

const quickPrompts = [
  "I have had a fever and sore throat for three days",
  "My child has a skin rash that is itchy",
  "I have back pain for two weeks",
];

// উত্তরের ভেতরের /doctors/<id> লিখাকে ক্লিকযোগ্য লিংকে বদলে দেয়
function renderText(text: string) {
  return text.split(/(\/doctors\/[a-f0-9]{24})/g).map((part, i) =>
    /^\/doctors\/[a-f0-9]{24}$/.test(part) ? (
      <Link key={i} href={part} className="font-bold underline">View profile</Link>
    ) : (
      part
    )
  );
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  async function send(content: string) {
    const message = content.trim();
    if (!message || loading) return;

    const history: Message[] = [...messages, { role: "user", text: message }];
    setMessages(history);
    setText("");
    setLoading(true);
    try {
      const r = await api("/api/assistant", "POST", { messages: history });
      setMessages([...history, { role: "assistant", text: r.reply }]);
    } catch (error) {
      toast.error((error as Error).message);
      setMessages([...history, { role: "assistant", text: "Sorry, I could not answer that. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  const bubble = "max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close assistant" : "Open MediConnect Assistant"}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-coral text-3xl text-white shadow-lg transition hover:scale-105 hover:brightness-110"
      >
        {open ? <HiX /> : <HiChatAlt2 />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[32rem] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-med/20 bg-white shadow-2xl">
          <div className="bg-med px-4 py-3 text-white">
            <p className="font-bold">MediConnect Assistant</p>
            <p className="flex items-center gap-1 text-xs text-white/85"><HiExclamation /> Emergency? Call 999 right away</p>
          </div>

          <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
            <div className={`${bubble} self-start bg-mint`}>{greeting}</div>

            {messages.length === 0 && (
              <div className="flex flex-col items-start gap-2">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => send(p)}
                    className="rounded-full border border-med/30 px-3 py-1.5 text-left text-sm text-med transition hover:bg-mint"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`${bubble} ${m.role === "user" ? "self-end bg-med text-white" : "self-start bg-mint"}`}>
                {m.role === "assistant" ? renderText(m.text) : m.text}
              </div>
            ))}
            {loading && <div className={`${bubble} animate-pulse self-start bg-mint`}>Thinking...</div>}
            <div ref={bottom} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2 border-t border-med/10 p-3">
            <input
              value={text}
              maxLength={600}
              onChange={(e) => setText(e.target.value)}
              placeholder="Describe how you feel..."
              aria-label="Message"
              className="min-w-0 flex-1 rounded-xl border border-med/25 px-3 py-2 outline-none focus:border-med focus:ring-2 focus:ring-coral/40"
            />
            <button disabled={loading || !text.trim()} className="rounded-xl bg-med px-4 font-semibold text-white disabled:opacity-50">
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}