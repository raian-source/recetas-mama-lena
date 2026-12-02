import { useEffect, useRef, type ReactNode } from "react";
import { Lock, Smartphone, ShieldCheck, Check } from "lucide-react";

export const CHECKOUT_URL = "https://pay.hotmart.com/Q108274739O";
export const CONTACT_EMAIL = "[TU-CORREO@ejemplo.com]"; // TODO: fill in your contact email
export const PRICE = "US$ 9.99";
export const TOTAL_VALUE = "US$ 27";
export const LAUNCH_BADGE = "Precio de lanzamiento"; // honest urgency only: remove when the launch price ends

function trackCheckout() {
  // window.fbq?.("track", "InitiateCheckout");
  // window.gtag?.("event", "begin_checkout", { value: 9.99, currency: "USD" });
}

export function CTAButton({ children, inverted = false, sub }: { children: ReactNode; inverted?: boolean; sub?: string }) {
  return (
    <div className="mx-auto w-full max-w-[480px]">
      <a
        href={CHECKOUT_URL}
        onClick={trackCheckout}
        className={`animate-breathe flex min-h-12 w-full flex-col items-center justify-center rounded-full px-6 py-[18px] text-center font-body shadow-soft ${
          inverted ? "bg-cream text-rose-deep" : "bg-rose-deep text-cream"
        }`}
      >
        <span className="text-[18px] font-semibold tracking-wide sm:text-[19px]">{children}</span>
        <span className="mt-0.5 text-[13px] opacity-90">{sub ?? `Acceso inmediato · Pago único de ${PRICE}`}</span>
      </a>
      <TrustRow light={inverted} />
    </div>
  );
}

export function TrustRow({ light = false }: { light?: boolean }) {
  const c = light ? "text-cream" : "text-soft";
  return (
    <div className={`mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] ${c}`}>
      <span className="inline-flex items-center gap-1"><Lock size={14} /> Pago 100% seguro por Hotmart</span>
      <span className="inline-flex items-center gap-1"><Smartphone size={14} /> Acceso inmediato en tu celular</span>
      <span className="inline-flex items-center gap-1"><ShieldCheck size={14} /> Garantía de 7 días</span>
    </div>
  );
}

export function Divider() {
  return (
    <div className="mx-auto my-6 flex max-w-xs items-center gap-3 text-gold" aria-hidden>
      <span className="h-px flex-1 bg-gold/60" />✦<span className="h-px flex-1 bg-gold/60" />
    </div>
  );
}

export function Heading({ script, children, light = false }: { script?: string; children: ReactNode; light?: boolean }) {
  return (
    <div className="text-center">
      {script && <p className={`font-script text-4xl ${light ? "text-cream" : "text-rose"}`}>{script}</p>}
      <h2 className={`font-display text-[34px] font-bold leading-tight sm:text-5xl ${light ? "text-cream" : "text-rose-deep"}`}>
        {children}
      </h2>
    </div>
  );
}

export function IconCircle({ children, tone = "sage" }: { children: ReactNode; tone?: "sage" | "rose" }) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${
        tone === "sage" ? "bg-sage-light text-sage-deep" : "bg-rose-light text-rose-deep"
      }`}
    >
      {children}
    </span>
  );
}

export function CheckItem({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <li className="flex gap-2">
      <Check size={20} className={`mt-1 shrink-0 ${light ? "text-cream" : "text-sage-deep"}`} />
      <span>{children}</span>
    </li>
  );
}

export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (el.classList.add("in"), io.disconnect()), { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} ref={ref} className={`fade-up px-5 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export const card = "rounded-[18px] border border-line bg-cream shadow-soft";
export const pill = "inline-block rounded-full border border-gold px-3 py-1 text-[13px]";
