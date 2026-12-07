"use client";

import { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";

export function PortalSignIn() {
  const [message, setMessage] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Portal access is issued to active clients. Send us your registered email and your relationship manager will set up credentials."
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-5 md:p-6">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal/10 text-royal">
        <Lock size={18} strokeWidth={2} />
      </span>
      <h2 className="mt-4 text-[20px] font-extrabold tracking-[-0.02em] text-ink">
        Client portal sign in
      </h2>
      <p className="mt-1 text-[11.5px] leading-5 text-muted">
        For active clients with issued credentials.
      </p>

      <div className="mt-5 space-y-3">
        <div>
          <label htmlFor="portal-email" className="field-label">
            Registered email
          </label>
          <input
            id="portal-email"
            type="email"
            required
            autoComplete="email"
            className="field"
            placeholder="name@company.com"
          />
        </div>
        <div>
          <label htmlFor="portal-password" className="field-label">
            Password
          </label>
          <input
            id="portal-password"
            type="password"
            required
            autoComplete="current-password"
            className="field"
            placeholder="••••••••"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-royal group mt-4 w-full">
        Sign in
        <ArrowRight size={14} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
      </button>

      {message && (
        <p role="status" className="mt-4 rounded-xl bg-ivory px-3.5 py-3 text-[11.5px] leading-5 text-ink/70">
          {message}
        </p>
      )}

      <p className="mt-4 text-center text-[10.5px] text-muted">
        Need access?{" "}
        <a href="/contact" className="font-bold text-royal hover:underline">
          Request credentials
        </a>
      </p>
    </form>
  );
}
