"use client";

import { useActionState } from "react";
import { submitWholesaleForm, type FormActionState } from "@/app/actions";
import { Button } from "@/components/ui/Button";

const initialState: FormActionState = { status: "idle", message: "" };

export function WholesaleForm() {
  const [state, formAction, pending] = useActionState(submitWholesaleForm, initialState);

  return (
    <form action={formAction} className="space-y-4 max-w-lg">
      <div>
        <label htmlFor="businessName" className="block text-sm font-medium mb-1">
          Nome da loja, sebo ou selo
        </label>
        <input
          id="businessName"
          name="businessName"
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
        <label htmlFor="volume" className="block text-sm font-medium mb-1">
          Volume estimado de compra (por mês)
        </label>
        <input
          id="volume"
          name="volume"
          type="text"
          required
          placeholder="ex: 20 a 50 unidades"
          className="w-full px-3 py-2 rounded border border-ink/20 bg-cream text-ink text-sm"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1">
          Mensagem (opcional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full px-3 py-2 rounded border border-ink/20 bg-cream text-ink text-sm"
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Pedir condições de atacado"}
      </Button>
      <p role="status" aria-live="polite" className="text-sm">
        {state.status === "success" && <span className="text-success-bright">{state.message}</span>}
        {state.status === "error" && <span className="text-error-bright">{state.message}</span>}
      </p>
    </form>
  );
}
