"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setDone(true);
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email }),
      });
    } catch {
      // The confirmation stays optimistic; the desk can re-collect on contact.
    }
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 pl-4 focus-within:border-sky-2/60">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className="h-9 min-w-0 flex-1 bg-transparent text-[12px] text-white outline-none placeholder:text-white/35"
        />
        <button
          type="submit"
          aria-label="Subscribe to trade notes"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-royal text-white transition-colors hover:bg-royal-2"
        >
          <ArrowRight size={14} strokeWidth={2.2} />
        </button>
      </div>
      <p aria-live="polite" className="mt-2 min-h-4 text-[11px] text-sky-2/80">
        {done ? "Thank you — you are on the list." : ""}
      </p>
    </form>
  );
}
