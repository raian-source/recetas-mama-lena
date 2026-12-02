import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Heart, Sparkles, Flower2, Leaf, Moon, Shield, Footprints, Coffee, Target, ListChecks,
  ListOrdered, MessageCircleHeart, Stethoscope, Check, Smartphone, BookOpen, Printer, ChevronDown,
} from "lucide-react";
import {
  CHECKOUT_URL, PRICE, TOTAL_VALUE, LAUNCH_BADGE, CTAButton, TrustRow, Divider, Heading,
  IconCircle, CheckItem, Section, card, pill,
} from "@/components/landing/ui";
import livro from "@/assets/livro3d.png.asset.json";
import oferta from "@/assets/oferta.png.asset.json";
import mamalena from "@/assets/mamalena.jpg.asset.json";

const SHOW_TESTIMONIALS = false;
const TITLE = "Los Secretos de la Cocina de Mamá Lena · 48 remedios + 3 regalos · US$ 9.99";
const DESC =
  "48 remedios caseros para la mujer latina: piel, cabello, panza, sueño, defensas, piernas y mañanas. PDF en español con 3 regalos. Acceso inmediato y garantía de 7 días.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      // TODO: add og:image with the absolute URL of the cover once published (`capa` asset)
    ],
  }),
  component: Landing,
});

const pains = [
  "Te miras los brazos y los codos y la piel se ve reseca, opaca, como de papel.",
  "Llega el frío y aparecen los copitos de caspa en tu blusa oscura.",
  "Después de comer, la panza se infla como si estuvieras de nueve meses.",
  "Das vueltas en la cama pensando en todo… y amaneces cansada.",
  "Al final del día tus piernas pesan como piedras de tanto estar de pie.",
  "Extrañas los remedios de tu mamá y de tu abuela… y en internet cada uno dice algo distinto.",
];

const benefits = [
  { I: Sparkles, t: "Piel suave y luminosa", n: 8, b: ["Brazos, codos y talones menos resecos", "Labios suaves aunque haga frío", "Ojitos menos hinchados por la mañana"], e: "Crema casera para brazos resecos, mascarilla de avena y miel" },
  { I: Flower2, t: "Cabello bonito y sin caspa", n: 6, b: ["La rutina de invierno para ver menos copitos", "Puntas más suaves y con brillo", "Rizos definidos y con menos frizz"], e: "Rutina de invierno contra la caspa, aceite de coco tibio" },
  { I: Leaf, t: "Panza ligera", n: 8, b: ["Tecitos para después de las comidas pesadas", "Costumbres para que la panza no se infle", "Ayuda casera para ir al baño con regularidad"], e: "Té de jengibre y menta, té de hinojo, masaje de panza" },
  { I: Moon, t: "Noches tranquilas", n: 7, b: ["Rituales para apagar la mente", "Tecitos calientitos antes de dormir", "Respiración de la abuela para calmarte"], e: "Té de plátano con cáscara y canela, té de tila" },
  { I: Shield, t: "Defensas y garganta", n: 7, b: ["Alivio casero cuando la garganta pica", "El caldo de pollo de la abuela, paso a paso", "Bebidas calientitas para los días de frío"], e: "Miel con limón tibia, gárgaras de sal, té de tomillo" },
  { I: Footprints, t: "Piernas ligeras", n: 6, b: ["Alivio para las piernas cansadas al final del día", "Baños de pies relajantes", "Ejercicios de 3 minutos si pasas mucho tiempo sentada o de pie"], e: "Piernas en alto, baño de pies con jengibre" },
  { I: Coffee, t: "Mañanas con energía", n: 6, b: ["Bebidas para empezar el día hidratada", "Tu café con canela, con menos azúcar", "Desayunos calientitos que llenan"], e: "Agua antes del café, agua de avena con canela" },
];

const goals: [string, string, string][] = [
  ["🌙", "Dormir mejor", "relajarte y descansar por la noche."],
  ["🌿", "Panza ligera", "sentir la panza menos inflada."],
  ["🦵", "Articulaciones", "aliviar las molestias del día a día."],
  ["☀️", "Energía", "empezar el día con más ánimo."],
  ["✨", "Piel y cabello", "cuidar tu piel y tu cabello con cariño."],
  ["🍯", "Tos y resfriado", "calmar la garganta en los días de frío."],
];

const chips = [
  { I: Target, t: "Para qué sirve" }, { I: ListChecks, t: "Ingredientes con medidas" }, { I: ListOrdered, t: "Paso a paso" },
  { I: MessageCircleHeart, t: "Consejo de Mamá Lena" }, { I: Stethoscope, t: "Cuándo ir al médico" },
];

const gifts = [
  { n: 1, t: "Plan de 7 días para una Panza Ligera", s: "Plan de 7 días", d: "Un tecito, una caminata y un hábito por día. Siete días de pequeños cambios para que tu panza se sienta más tranquila, con tracker para marcar tu progreso.", v: "US$ 12", pos: "0% 100%" },
  { n: 2, t: "Rutina de Belleza Natural de la Abuela", s: "Rutina de Belleza", d: "Tu rutina de mañana y noche, un cariñito para cada día de la semana, tu spa de domingo de 60 minutos y los 10 mandamientos de la piel bonita.", v: "US$ 12", pos: "50% 100%" },
  { n: 3, t: "La Despensa de Mamá Lena", s: "La Despensa", d: "Tu lista de compras en español e inglés, con dónde encontrar cada ingrediente en el súper de EE. UU. y cómo guardarlo.", v: "US$ 7", pos: "100% 100%" },
];

const stack: [string, string, string][] = [
  ["Libro Los Secretos de la Cocina de Mamá Lena", "48 remedios caseros en 7 capítulos, una receta por página", "US$ 27"],
  ["Regalo 1 · Plan de 7 días para una Panza Ligera", "Plan día a día + tracker", "GRATIS hoy"],
  ["Regalo 2 · Rutina de Belleza Natural de la Abuela", "Rutina diaria, semanal y spa de domingo", "GRATIS hoy"],
  ["Regalo 3 · La Despensa de Mamá Lena", "Lista de compras español–inglés", "GRATIS hoy"],
  ["Extras dentro del libro", "Índice rápido, tabla de medidas, avisos de seguridad y páginas para tus notas", ""],
  ["Acceso inmediato y para siempre", "Un solo PDF de 78 páginas en tu celular, tableta o impreso", ""],
];

const faqs: [string, string][] = [
  ["¿Qué recibo exactamente?", "Un PDF de 78 páginas con el libro completo (48 recetas en 7 capítulos) y los 3 regalos al final: el Plan de 7 días para una Panza Ligera, la Rutina de Belleza Natural de la Abuela y La Despensa de Mamá Lena."],
  ["¿Cómo lo recibo?", "Al instante, por correo. Apenas se confirme tu pago, recibes tu libro en PDF para leerlo en el celular. Revisa también spam o promociones."],
  ["¿Lo puedo leer en el celular?", "¡Sí! Está diseñado con letra grande para leerlo cómodo en el celular, la tableta o la computadora."],
  ["¿Lo puedo imprimir?", "Claro. Está en tamaño carta (Letter), perfecto para imprimir en casa."],
  ["¿Encuentro los ingredientes en EE. UU.?", "Sí. Están en supermercados comunes, farmacias o el pasillo latino. Además, el Regalo 3 te dice cómo se llama cada ingrediente en inglés."],
  ["¿Es un libro físico?", "No, es digital. No pagas envío y lo tienes en minutos."],
  ["¿Las recetas reemplazan a mi médico o mis medicinas?", "No, mija. Es contenido educativo con remedios caseros tradicionales para molestias pequeñas. Nunca dejes un tratamiento por un remedio casero. Por eso cada receta dice cuándo ir al médico."],
  ["Estoy embarazada, tomo medicamentos o tengo problemas de riñón, ¿puedo usarlas?", "Consulta primero a tu médico. En el libro marcamos con un aviso las recetas que necesitan más cuidado en esos casos."],
  ["¿Por qué cuesta solo US$ 9.99?", "Es el precio de lanzamiento. Quiero que llegue a muchas casas latinas. Pagas una sola vez y es tuyo para siempre."],
  ["¿Me van a cobrar algo más?", "No. Es un pago único de US$ 9.99. Sin mensualidades ni cobros escondidos."],
  ["¿Y si no me gusta?", "Tienes 7 días de garantía. Pides el reembolso en Hotmart y te devolvemos el 100%."],
  ["¿Es seguro pagar? ¿Qué es Hotmart?", "Hotmart es una plataforma internacional de pagos para productos digitales. Tus datos están protegidos y pagas con los métodos que aparecen en el checkout."],
  ["No me llevo bien con la tecnología, ¿cómo lo abro?", "Muy fácil: abres el correo, tocas el botón de descarga y el libro se abre en tu celular. Si te trabas, escríbenos y te ayudamos."],
  ["¿En qué idioma está?", "En español, con los nombres de los ingredientes también en inglés para encontrarlos en la tienda."],
];

function Avatar({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <img src={mamalena.url} alt="Retrato de Mamá Lena" loading="lazy" width={size} height={size}
      style={{ width: size, height: size, objectPosition: "50% 22%" }} className={`shrink-0 rounded-full object-cover ${className}`} />
  );
}

function Landing() {
  const [open, setOpen] = useState<number[]>(() => faqs.flatMap(([q], i) => (q === "¿Cómo lo recibo?" || q === "¿Me van a cobrar algo más?" ? [i] : [])));
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    const hide = ["oferta", "final"].map((id) => document.getElementById(id));
    const vis = new Map<Element, boolean>();
    let pastHero = false;
    const update = () => setShowBar(pastHero && ![...vis.values()].some(Boolean));
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === heroCta) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        else vis.set(e.target, e.isIntersecting);
      });
      update();
    });
    heroCta && io.observe(heroCta);
    hide.forEach((h) => h && io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <main className="pb-24 md:pb-0">
      {/* A) Announcement */}
      <div className="sticky top-0 z-40 bg-rose-deep px-3 py-2 text-center text-[13px] text-cream">
        ✨ Precio de lanzamiento: 48 remedios + 3 regalos por solo US$ 9.99
      </div>

      {/* B) Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div className="text-center md:text-left">
            <span className={`${pill} text-rose-deep`}>De la cocina de @mamalena.remedios</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-rose-deep sm:text-5xl">Los 48 remedios caseros de la <span className="font-script font-normal text-rose">cocina de Mamá Lena</span></h1>
            <p className="mt-4 font-display text-[22px] italic leading-snug sm:text-2xl">
              Recetas naturales de mi abuela, pasadas de generación en generación, para sentirte mejor con lo que ya tienes en tu cocina.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm md:row-span-2">
            <div className="absolute inset-0 -z-10 rounded-full bg-rose-light blur-3xl" />
            <img src={livro.url} alt="Libro Los Secretos de la Cocina de Mamá Lena" width={828} height={1104} fetchPriority="high" className="w-full" />
            <span className="absolute right-0 top-6 rotate-12 rounded-full bg-gold px-4 py-2 text-[14px] font-semibold text-cream shadow-soft">48 recetas + 3 regalos</span>
          </div>
          <div>
            <ul className="space-y-2">
              {["48 remedios caseros paso a paso, con medidas claras", "Hechos para la mujer latina en EE. UU., con ingredientes del súper", "3 regalos incluidos: plan de 7 días, rutina de belleza y lista de compras", "En cada receta: cuándo SÍ ir al médico"].map((t) => <CheckItem key={t}>{t}</CheckItem>)}
            </ul>
            <div className="mt-6 text-center">
              <span className={`${pill} bg-gold-light/50 text-ink`}>{LAUNCH_BADGE}</span>
              <p className="mt-2 text-soft">Precio normal <s>{TOTAL_VALUE}</s></p>
              <p className="font-display text-5xl font-bold text-rose-deep">Hoy: {PRICE}</p>
              <p className="mb-5 text-[15px] text-soft">Menos de lo que cuesta un café ☕</p>
              <div id="hero-cta"><CTAButton sub="PDF en tu celular al instante · Garantía de 7 días · Pago único">SÍ, QUIERO MIS SECRETOS</CTAButton></div>
            </div>
          </div>
        </div>
      </section>

      {/* B2) Para qué te ayuda */}
      <Section>
        <Heading script="mija,">Para qué te ayuda</Heading>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {goals.map(([e, t, d]) => (
            <article key={t} className={`${card} p-5 text-center`}>
              <span className="text-4xl" aria-hidden>{e}</span>
              <h3 className="mt-2 font-display text-[22px] font-bold text-rose-deep">{t}</h3>
              <p className="mt-1 text-[16px] text-soft">Recetas que pueden ayudarte a {d}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* C) Para ti */}
      <Section className="bg-cream-2">
        <Heading script="mija,">Esto es para ti si…</Heading>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {pains.map((p) => (
            <div key={p} className={`${card} flex items-start gap-4 p-5`}>
              <IconCircle tone="rose"><Heart size={20} /></IconCircle><p>{p}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center font-display text-[22px] italic">
          Tú cuidas a todos. Ahora te toca a ti, con cariño y con lo que ya tienes en casa.
        </p>
      </Section>

      {/* D) Beneficios */}
      <Section>
        <Heading script="Imagínate…">Todo lo que puedes empezar a sentir en tu cuerpo</Heading>
        <p className="mx-auto mt-3 max-w-2xl text-center text-soft">48 secretos organizados en 7 áreas de tu vida, para que encuentres lo que necesitas en segundos.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {benefits.map(({ I, t, n, b, e }) => (
            <article key={t} className={`${card} p-6`}>
              <div className="flex items-center justify-between gap-2">
                <IconCircle><I size={20} /></IconCircle>
                <span className={`${pill} text-rose-deep`}>{n} recetas</span>
              </div>
              <h3 className="mt-4 font-display text-[22px] font-bold text-rose-deep">{t}</h3>
              <ul className="mt-2 space-y-1.5 text-[16px]">{b.map((x) => <CheckItem key={x}>{x}</CheckItem>)}</ul>
              <p className="mt-3 text-[15px] italic text-soft">Ejemplo: {e}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="font-display text-2xl font-bold text-rose-deep">Y en cada receta encuentras:</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {chips.map(({ I, t }) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-sage-light px-4 py-2 text-[15px] text-sage-deep"><I size={16} />{t}</span>
            ))}
          </div>
          <p className="mx-auto mb-8 mt-6 max-w-xl text-[13px] text-soft">Remedios caseros tradicionales para molestias pequeñas del día a día. Los resultados varían de persona a persona.</p>
          <CTAButton>QUIERO SENTIRME ASÍ</CTAButton>
        </div>
      </Section>

      {/* E) Quién es */}
      <Section className="bg-rose-light">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[24px] border border-gold" />
            <img src={mamalena.url} alt="Mamá Lena en su cocina con su cafecito" loading="lazy" width={572} height={1024} className="relative aspect-[4/5] w-full rounded-[24px] object-cover" />
          </div>
          <div>
            <p className="font-script text-4xl text-rose">Querida mija,</p>
            <h2 className="font-display text-[34px] font-bold leading-tight text-rose-deep sm:text-4xl">Soy Mamá Lena, y te abro las puertas de mi cocina</h2>
            <div className="mt-4 space-y-4">
              <p>En mis videos me ves con mi cafecito, contándote los truquitos que aprendí de mi mamá y de mi abuela: la cremita para la piel reseca, el tecito de plátano para dormir, el té de jengibre y menta para la panza…</p>
              <p>Ustedes me pedían siempre lo mismo: '¡Mamá Lena, escríbelo todo!'. Así que reuní mis 48 secretos favoritos en un libro bonito, ordenado y fácil de seguir, y le agregué 3 regalitos para que lo pongas en práctica.</p>
              <p>No soy médica, mija, y nunca te voy a prometer milagros. Te comparto tradición, cariño y sentido común: primero lo de la casa, y si no mejora, al médico.</p>
            </div>
            <p className="mt-4 font-script text-4xl text-rose-deep">Mamá Lena</p>
            <p className="text-soft">@mamalena.remedios</p>
            <p className="mt-4 text-[13px] text-soft">Mamá Lena es una personaje presentadora creada con IA para compartir la sabiduría de nuestras abuelas.</p>
          </div>
        </div>
      </Section>

      {/* F) Mira por dentro */}
      <Section>
        <Heading>Así de bonita y clara es cada receta</Heading>
        <div className="mx-auto mt-10 max-w-2xl rounded-[20px] border-2 border-gold-light bg-cream p-6 shadow-big sm:p-10">
          <span className="rounded-full bg-rose-deep px-3 py-1 text-[12px] tracking-widest text-cream">CAPÍTULO 3 · DIGESTIÓN Y PANZA</span>
          <h3 className="mt-4 font-display text-4xl font-bold text-rose-deep">Té de jengibre y menta</h3>
          <p className="mt-3"><b>Para qué sirve:</b> Puede ayudar a tu digestión y muchas veces la panza se siente menos inflada después de comer.</p>
          <p className="mt-3"><b>Ingredientes:</b> 2 tazas de agua · 1 cucharadita de jengibre fresco rallado · Unas 6 hojitas de menta fresca</p>
          <p className="mt-3 font-semibold">Paso a paso:</p>
          <ol className="ml-5 list-decimal space-y-1">
            <li>Hierve el agua con el jengibre 10 minutos.</li>
            <li>Apaga, agrega la menta, tapa y deja reposar 5 minutos.</li>
            <li>Cuela.</li>
            <li>Tómalo tibio, despacito, después de la comida más pesada.</li>
          </ol>
          <div className="mt-5 flex gap-4 rounded-2xl bg-rose-light p-4">
            <Avatar size={56} />
            <div><p className="font-script text-2xl text-rose-deep">Consejo de Mamá Lena</p><p className="text-[16px]">Come despacio, mastica bien y camina 10 minutos después de comer. El tecito ayuda, pero la costumbre hace la mitad del trabajo.</p></div>
          </div>
          <div className="mt-4 rounded-2xl border border-sage p-4 text-[16px]"><b className="text-sage-deep">Cuándo ir al médico:</b> Si la hinchazón no se va, tienes dolor fuerte, vómitos, sangre en las heces o bajas de peso sin razón.</div>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-center italic text-soft">Así vienen las 48 recetas: una por página, con letra grande, para leer en el celular o imprimir y pegar en el refri.</p>
      </Section>

      {/* G) Regalos */}
      <Section className="bg-cream-2">
        <Heading script="Y como a mí me gusta consentir…">Te llevas 3 regalos de Mamá Lena</Heading>
        <p className="mx-auto mt-3 max-w-2xl text-center text-soft">Vienen dentro del mismo PDF, al final del libro. Un solo archivo, nada que buscar.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {gifts.map((g) => (
            <article key={g.n} className={`${card} overflow-hidden`}>
              <div className="aspect-[4/3] bg-rose-light" role="img" aria-label={`Portada del regalo ${g.n}: ${g.t}`}
                style={{ backgroundImage: `url(${oferta.url})`, backgroundSize: "330%", backgroundPosition: g.pos }} />
              <div className="p-6">
                <span className="rounded-full bg-rose px-3 py-1 text-[12px] tracking-widest text-cream">REGALO {g.n}</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-rose-deep">{g.t}</h3>
                <p className="mt-2 text-[16px]">{g.d}</p>
                <p className="mt-4"><span className="rounded-full bg-sage px-3 py-0.5 font-semibold text-cream">GRATIS hoy</span></p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* H) Oferta */}
      <section id="oferta" className="bg-rose-light px-5 py-16 sm:py-20">
        <div className="relative mx-auto max-w-[600px] rounded-[20px] border-2 border-gold bg-cream p-6 pt-10 shadow-big sm:p-10">
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-5 py-1.5 text-[14px] font-semibold text-cream">{LAUNCH_BADGE}</span>
          <img src={oferta.url} alt="El libro y los 3 regalos de Mamá Lena" loading="lazy" width={1800} height={1350} className="w-full rounded-xl" />
          <div className="mt-6"><Heading script="para ti, mija">Todo lo que recibes hoy</Heading></div>
          <ul className="mt-8 space-y-4">
            {stack.map(([n, d, v]) => (
              <li key={n} className="flex items-start gap-3">
                <Check size={20} className="mt-1 shrink-0 text-sage-deep" />
                <div className="min-w-0 flex-1"><b>{n}</b><p className="text-[15px] text-soft">{d}</p></div>
                <span className="shrink-0 text-[15px]">{v === "GRATIS hoy" ? <b className="text-sage-deep">GRATIS hoy</b> : v ? <s className="text-soft">{v}</s> : <b className="text-sage-deep">Incluido</b>}</span>
              </li>
            ))}
          </ul>
          <Divider />
          <div className="flex items-center justify-between font-display text-2xl"><span>Precio normal:</span><s className="text-3xl text-rose">{TOTAL_VALUE}</s></div>
          <div className="mt-6 text-center">
            <p className="text-soft">Hoy, con el precio de lanzamiento, todo por solo</p>
            <p className="font-display text-[72px] font-bold leading-none text-rose-deep">{PRICE}</p>
            <p className="mt-2">Pago único · Sin mensualidades · Para siempre</p>
            <span className="mt-3 inline-block rounded-full bg-sage-light px-4 py-1 text-[15px] text-sage-deep">Menos de lo que cuesta un café ☕</span>
            <p className="mx-auto my-6 max-w-md text-[15px] italic text-soft">Quiero que este libro llegue a muchas casas latinas. Por eso, mientras dure el lanzamiento, lo dejo a un precio que cualquier mujer pueda regalarse.</p>
            <CTAButton>SÍ, QUIERO TODO POR US$ 9.99</CTAButton>
            {/* Payment icons: add only methods enabled in the Hotmart checkout */}
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[600px] flex-wrap justify-center gap-6 text-[15px]">
          {[[Smartphone, "Lo recibes en minutos en tu correo"], [BookOpen, "Letra grande, fácil de leer"], [Printer, "Puedes imprimirlo"]].map(([I, t]) => {
            const Ic = I as typeof Smartphone;
            return <span key={t as string} className="inline-flex items-center gap-2"><Ic size={18} className="text-rose-deep" />{t as string}</span>;
          })}
        </div>
      </section>

      {/* I) Garantía */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 grid h-36 w-36 place-items-center rounded-full border-4 border-double border-gold bg-gold-light/40 shadow-soft">
            <div><p className="font-display text-4xl font-bold leading-none text-rose-deep">7 DÍAS</p><p className="text-[13px] tracking-[0.3em] text-ink">GARANTÍA</p></div>
          </div>
          <Heading>Pruébalo 7 días sin riesgo</Heading>
          <p className="mx-auto mt-4 max-w-md rounded-[18px] border-2 border-gold bg-gold-light/30 px-5 py-4 font-display text-[22px] font-bold text-rose-deep">Garantía de 7 días: si no te gusta, te devolvemos tu dinero. Sin preguntas.</p>
          <p className="mb-8 mt-4">Descarga tu libro, léelo con calma y prueba las recetas. Si por cualquier motivo no te gusta, pide el reembolso dentro de los 7 días y te devolvemos el 100% de tu dinero. Así de simple, mija. El reembolso se pide directamente en Hotmart, en pocos clics.</p>
          <CTAButton>QUIERO PROBARLO SIN RIESGO</CTAButton>
        </div>
      </Section>

      {/* J) Testimonios */}
      {/* TODO: replace with real, authorized testimonials (screenshots or text) or remove this section before publishing. Never publish placeholders. */}
      {SHOW_TESTIMONIALS && (
        <Section className="bg-cream-2">
          <Heading>Lo que dicen las mujeres que ya lo tienen</Heading>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-[18px] border-2 border-dashed border-soft/40 p-6">
                <span className="rounded bg-gold-light px-2 py-1 text-[11px] font-semibold">EJEMPLO — REEMPLAZAR CON TESTIMONIO REAL</span>
                <div className="mt-4 h-12 w-12 rounded-full bg-line" />
                <p className="mt-3">[Testimonio real de clienta aquí]</p><p className="text-soft">[Nombre, Estado]</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* K) FAQ */}
      <Section className="bg-cream-2">
        <Heading>Preguntas frecuentes</Heading>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className={card}>
              <button onClick={() => setOpen(open.includes(i) ? open.filter((x) => x !== i) : [...open, i])} aria-expanded={open.includes(i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
                <span>{q}</span><ChevronDown className={`shrink-0 text-rose-deep transition-transform ${open.includes(i) ? "rotate-180" : ""}`} />
              </button>
              {open.includes(i) && <p className="px-5 pb-5 text-[16px]">{a}</p>}
            </div>
          ))}
        </div>
      </Section>

      {/* L) Final */}
      <section id="final" className="bg-rose-deep px-5 py-16 text-center text-cream sm:py-20">
        <div className="mx-auto max-w-2xl">
          <Avatar size={112} className="mx-auto border-4 border-cream" />
          <div className="mt-4"><Heading script="Con todo mi cariño," light>Hoy te toca a ti, mija</Heading></div>
          <p className="mt-4">48 secretos de mi cocina y 3 regalos para cuidarte por dentro y por fuera. Todo en un solo libro, en tu celular en minutos, por menos de 10 dólares.</p>
          <ul className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-2 text-left text-[16px]">
            {["48 recetas paso a paso", "3 regalos incluidos", "Acceso inmediato", "Garantía de 7 días"].map((t) => <CheckItem key={t} light>{t}</CheckItem>)}
          </ul>
          <span className="mt-6 inline-block rounded-full border border-gold-light px-3 py-1 text-[13px]">{LAUNCH_BADGE}</span>
          <p className="mb-6 mt-2 font-display text-4xl"><span className="text-[18px]">Precio normal </span><s className="opacity-70">{TOTAL_VALUE}</s> → <b>{PRICE}</b></p>
          <CTAButton inverted>SÍ, QUIERO LOS SECRETOS DE MAMÁ LENA</CTAButton>
        </div>
      </section>

      {/* M) Footer */}
      <footer className="px-5 py-10 text-center text-[13px] text-soft">
        <p>© 2026 Mamá Lena | Remedios Caseros · @mamalena.remedios</p>
        <p className="mt-2"><Link to="/privacidad" className="underline">Privacidad</Link> · <Link to="/terminos" className="underline">Términos</Link> · <Link to="/contacto" className="underline">Contacto</Link></p>
        <p className="mx-auto mt-4 max-w-3xl text-[12px] leading-relaxed">Contenido educativo, no es consejo médico. Mamá Lena es una personaje presentadora creada con IA; no es médica ni profesional de salud. Estas declaraciones no han sido evaluadas por la Administración de Alimentos y Medicamentos (FDA). Este producto no pretende diagnosticar, tratar, curar ni prevenir ninguna enfermedad y no sustituye el consejo de un profesional de la salud. Los resultados varían de persona a persona. Consulta a tu médico antes de usar cualquier remedio, sobre todo si estás embarazada, das pecho, tomas medicamentos o tienes problemas de riñón. Nunca des miel a bebés menores de 1 año. Pago procesado por Hotmart.</p>
      </footer>

      {/* Sticky mobile bar */}
      <div className={`fixed inset-x-0 bottom-0 z-50 border-t border-gold bg-cream px-4 pt-3 shadow-big transition-transform md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
        <a href={CHECKOUT_URL} className="flex min-h-12 w-full items-center justify-center rounded-full bg-rose-deep px-5 py-3 text-[18px] font-semibold text-cream">Quiero mi libro · {PRICE}</a>
      </div>
    </main>
  );
}
