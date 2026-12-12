import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PolicyLayout({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-cream text-ink py-16 sm:py-24">
      <Container className="max-w-2xl">
        <h1 className="font-display font-semibold text-3xl sm:text-4xl mb-2">{title}</h1>
        <p className="text-xs text-ink/50 mb-10">Última atualização: {updatedAt}</p>
        <div className="prose-policy space-y-6 text-sm text-ink/80 leading-relaxed [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-lg [&_h2]:text-ink [&_h2]:mt-8 [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          {children}
        </div>
      </Container>
    </section>
  );
}
