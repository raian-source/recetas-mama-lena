import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/legal/LegalPage";
import { CONTACT_EMAIL } from "@/components/landing/ui";

export const Route = createFileRoute("/privacidad")({
  head: () => legalHead("Política de privacidad", "Cómo cuidamos tus datos cuando compras el libro de Mamá Lena."),
  component: () => (
    <LegalPage title="Política de privacidad">
      <p>Respetamos tu privacidad. Esta página explica qué datos se usan cuando visitas este sitio o compras el libro.</p>
      <p><b>Pagos:</b> el pago lo procesa Hotmart. Tus datos de pago (tarjeta, dirección, correo) los recibe y protege Hotmart según su propia política de privacidad. Nosotros no guardamos los datos de tu tarjeta.</p>
      <p><b>Correo:</b> usamos tu correo solo para enviarte el acceso a tu libro y responder tus mensajes de soporte.</p>
      <p><b>Herramientas de medición:</b> si este sitio usa herramientas de análisis o publicidad, pueden guardar cookies para saber cómo se usa la página. Puedes borrarlas o bloquearlas desde tu navegador.</p>
      <p>No vendemos tus datos a nadie.</p>
      <p>Si tienes preguntas sobre tus datos, escríbenos a <b>{CONTACT_EMAIL}</b>.</p>
    </LegalPage>
  ),
});
