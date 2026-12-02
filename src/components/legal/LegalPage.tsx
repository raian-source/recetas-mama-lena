import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-5 py-14">
      <Link to="/" className="text-[15px] text-rose-deep underline">← Volver al inicio</Link>
      <h1 className="mt-6 font-display text-4xl font-bold text-rose-deep">{title}</h1>
      <div className="mt-6 space-y-4 text-[17px] leading-relaxed">{children}</div>
    </main>
  );
}

export function legalHead(title: string, description: string) {
  const t = `${title} · Mamá Lena Remedios Caseros`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
