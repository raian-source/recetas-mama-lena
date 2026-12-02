import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/legal/LegalPage";
import { CONTACT_EMAIL } from "@/components/landing/ui";

export const Route = createFileRoute("/contacto")({
  head: () => legalHead("Contacto", "Escríbele al equipo de Mamá Lena para dudas sobre tu libro o tu compra."),
  component: () => (
    <LegalPage title="Contacto">
      <p>¿Tienes una duda sobre tu libro, tu acceso o tu compra? Escríbenos y te ayudamos con cariño.</p>
      <p>Correo: <b>{CONTACT_EMAIL}</b></p>
      <p>Si no recibiste tu PDF, revisa también tu carpeta de spam o promociones. Los reembolsos se piden directamente en Hotmart dentro de los 7 días.</p>
    </LegalPage>
  ),
});
