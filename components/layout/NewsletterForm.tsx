"use client";

import { useActionState } from "react";
import { subscribeToNewsletter, type FormActionState } from "@/app/actions";

const initialState: FormActionState = { status: "idle", message: "" };

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="newsletter-email" className="text-sm font-medium text-cream">
        Receba novidades e dicas de manutenção
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="seu@email.com"
          className="flex-1 min-w-0 px-3 py-2 rounded bg-ink-soft border border-ink-line text-cream placeholder:text-cream/50 text-sm"
        />
        <button
          type="submit"
          disabled={pending}
          className="px-4 py-2 rounded bg-gold text-ink text-sm font-semibold hover:bg-gold-agulha transition-colors disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Assinar"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-xs">
        {state.status === "success" && <span className="text-gold-agulha">{state.message}</span>}
        {state.status === "error" && <span className="text-error-bright">{state.message}</span>}
      </p>
    </form>
  );
}
