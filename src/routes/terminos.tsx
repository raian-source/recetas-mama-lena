import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/legal/LegalPage";
import { CONTACT_EMAIL } from "@/components/landing/ui";

export const Route = createFileRoute("/terminos")({
  head: () => legalHead("Términos de uso", "Condiciones de compra y uso del libro digital de Mamá Lena."),
  component: () => (
    <LegalPage title="Términos de uso">
      <p><b>El producto:</b> es un libro digital en PDF. No es un libro físico y no tiene costo de envío.</p>
      <p><b>Pago:</b> es un pago único, procesado por Hotmart. No hay mensualidades ni cobros adicionales.</p>
      <p><b>Garantía:</b> tienes 7 días desde la compra para pedir el reembolso del 100% directamente en Hotmart, sin preguntas.</p>
      <p><b>Uso personal:</b> el libro es para tu uso personal. No está permitido revenderlo, copiarlo ni compartirlo públicamente.</p>
      <p><b>Aviso de salud:</b> el contenido es educativo y no es consejo médico. No sustituye la consulta con un profesional de la salud. Consulta a tu médico antes de usar cualquier remedio, sobre todo si estás embarazada, das pecho, tomas medicamentos o tienes problemas de salud. Los resultados varían de persona a persona.</p>
      <p><b>Personaje:</b> Mamá Lena es una personaje presentadora creada con IA; no es médica ni profesional de salud.</p>
      <p>Para cualquier duda, escríbenos a <b>{CONTACT_EMAIL}</b>.</p>
    </LegalPage>
  ),
});
