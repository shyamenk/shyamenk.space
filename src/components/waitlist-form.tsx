"use client";

import { useActionState, useEffect, useRef } from "react";
import { subscribe } from "@/app/subscribe/actions";
import type { Source, SubscribeState } from "@/lib/subscribe";

const initialState: SubscribeState = { status: "idle", message: "" };

export function WaitlistForm({ source, label = "Join the waitlist" }: { source: Source; label?: string }) {
  const [state, formAction, pending] = useActionState(subscribe, initialState);
  // Kept outside the form: React resets form fields after each action, which would zero a hidden input.
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function submit(formData: FormData) {
    formData.set("startedAt", String(startedAt.current));
    formAction(formData);
  }

  if (state.status === "success") {
    return (
      <p role="status" className="text-green-400">
        {state.message}
      </p>
    );
  }

  return (
    <form action={submit} noValidate className="w-full">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="source" value={source} />
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor={`waitlist-${source}`} className="sr-only">
          Email
        </label>
        <input
          id={`waitlist-${source}`}
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.email}
          aria-invalid={state.status === "error"}
          aria-describedby={`waitlist-${source}-status`}
          placeholder="you@company.com"
          className={`min-w-0 flex-1 basis-56 rounded-full border bg-pit px-5 py-3 text-bone placeholder:text-bone/35 outline-none transition focus:border-lava focus:ring-2 focus:ring-lava/30 ${
            state.status === "error" ? "border-crimson" : "border-white/10"
          }`}
        />
        <button
          type="submit"
          disabled={pending}
          className="ember-btn rounded-full bg-void px-7 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Joining…" : label}
        </button>
      </div>
      <p id={`waitlist-${source}-status`} role="status" aria-live="polite" className="mt-2 min-h-5 text-sm text-crimson">
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
