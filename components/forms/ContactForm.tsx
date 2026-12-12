"use client";

import { useActionState } from "react";
import { submitContactForm, type FormActionState } from "@/app/actions";
import { Button } from "@/components/ui/Button";

const initialState: FormActionState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Nome
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full px-3 py-2 rounded border border-ink/20 bg-cream text-ink text-sm"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-3 py-2 rounded border border-ink/20 bg-cream text-ink text-sm"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-3 py-2 rounded border border-ink/20 bg-cream text-ink text-sm"
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Enviar mensagem"}
      </Button>
      <p role="status" aria-live="polite" className="text-sm">
        {state.status === "success" && <span className="text-success-bright">{state.message}</span>}
        {state.status === "error" && <span className="text-error-bright">{state.message}</span>}
      </p>
    </form>
  );
}
