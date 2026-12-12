"use client";

import { useRef, useState, type FormEvent } from "react";
import { allTools } from "@/lib/tools-data";

const topics = ["Report a problem", "Suggest a tool", "Request a correction", "Question or other"] as const;
const toolOptions = allTools.filter((t) => t.functional).sort((a, b) => a.name.localeCompare(b.name));

const fieldClass =
  "w-full rounded-xl border border-ink/15 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition focus:border-moss focus:shadow-[0_0_0_4px_rgba(31,92,76,0.15)]";

type Status = "idle" | "short" | "sending" | "sent" | "limited" | "unavailable" | "error";

// Posts to /api/contact. No address is ever shown or sent to the browser; no tracking scripts or CAPTCHA.
export default function ContactForm() {
  const opened = useRef(Date.now());
  const [topic, setTopic] = useState<string>(topics[0]);
  const [tool, setTool] = useState("");
  const [message, setMessage] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim().length < 10) { setStatus("short"); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, tool, message, replyTo, company_website: trap, t0: opened.current }),
      });
      if (res.ok) { setStatus("sent"); setMessage(""); setReplyTo(""); setTool(""); return; }
      setStatus(res.status === 429 ? "limited" : res.status === 503 ? "unavailable" : "error");
    } catch {
      setStatus("error");
    }
  };

  const note: Record<Status, string> = {
    idle: "",
    sending: "Sending...",
    short: "Please write at least a short message (10 characters).",
    sent: "Thanks, your message was sent.",
    limited: "Too many messages from this connection. Please try again in an hour.",
    unavailable: "The contact form is not available right now. Please try again later.",
    error: "The message could not be sent. Your text is still here, so you can try again.",
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          What is this about?
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className={fieldClass}>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          Which tool? (optional)
          <select value={tool} onChange={(e) => setTool(e.target.value)} className={fieldClass}>
            <option value="">Not about one tool</option>
            {toolOptions.map((t) => <option key={t.slug}>{t.name}</option>)}
          </select>
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Your message
        <textarea
          value={message}
          onChange={(e) => { setMessage(e.target.value); if (status === "short") setStatus("idle"); }}
          rows={6}
          maxLength={4000}
          placeholder="Tell us what happened or what you would like to see. For a problem, name the browser and what you clicked. Please do not include private files or passwords."
          className={fieldClass}
          aria-invalid={status === "short"}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Your email, only if you want a reply (optional)
        <input type="email" value={replyTo} onChange={(e) => setReplyTo(e.target.value)} autoComplete="email" className={fieldClass} />
      </label>

      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-premium rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper hover:bg-ink/85 disabled:opacity-60">
          Send message
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${status === "sent" ? "text-moss" : status === "idle" || status === "sending" ? "text-slate" : "text-[#B3261E]"}`}>
          {note[status]}
        </p>
      </div>
    </form>
  );
}
