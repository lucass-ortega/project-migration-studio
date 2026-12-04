import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Políticas de privacidad | Del Valle Rent a Car" },
      {
        name: "description",
        content:
          "Cómo tratamos los datos personales en delvallerentacar.net: qué información recogemos, con qué fines, quién la procesa y qué derechos tenés.",
      },
      { property: "og:title", content: "Políticas de privacidad | Del Valle Rent a Car" },
      {
        property: "og:description",
        content:
          "Transparencia sobre el tratamiento de datos en nuestro sitio de alquiler de autos en General Roca.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://delvallerentacar.net/privacidad" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://delvallerentacar.net/privacidad" }],
  }),
  component: PrivacyPage,
});

const ultimos = {
  contact: "delvallerentacar23@gmail.com",
  phone: "+54 9 2985 08-5908",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-bold text-primary">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
        {children}
      </div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="POLÍTICAS DE PRIVACIDAD"
        title="Tus datos, tratados con respeto"
        description="Te explicamos qué información recogemos en este sitio, para qué la usamos y qué derechos tenés sobre ella."
      />

      <article className="mx-auto max-w-3xl space-y-8 px-6 py-14">
        <p className="text-sm text-muted-foreground">Última actualización: 4 de diciembre de 2026.</p>

        <Section title="Quién es el responsable">
          <p>
            Del Valle Rent a Car, con atención en General Roca, Río Negro (Alto Valle, Patagonia). Podés
            escribirnos a <a className="underline" href={`mailto:${ultimos.contact}`}>{ultimos.contact}</a> o
            comunicarte al {ultimos.phone}.
          </p>
        </Section>

        <Section title="Qué datos recogemos y con qué finalidad">
          <p>
            Cuando consultás o solicitás una reserva, nos facilitás voluntariamente tu nombre, teléfono,
            correo electrónico, fechas y horarios del viaje, el recorrido o destino y la cantidad de
            pasajeros. Usamos esa información solo para responder tu consulta, coordinar la disponibilidad y
            concretar la entrega y la devolución del vehículo.
          </p>
          <p>
            No procesamos pagos en línea: la seña y el saldo se coordinan por WhatsApp o por teléfono con
            nuestro equipo.
          </p>
        </Section>

        <Section title="Medición de visitas">
          <p>
            Este sitio utiliza la medición de visitas de Lovable, la plataforma que lo publica. Esa medición
            no usa cookies, no guarda nada en tu dispositivo, no conserva direcciones IP y no te identifica
            como persona. Lovable recopila estos datos para nosotros. Su{" "}
            <a
              className="underline"
              href="https://lovable.dev/privacy"
              target="_blank"
              rel="noreferrer"
            >
              política de privacidad
            </a>{" "}
            explica cómo los trata.
          </p>
          <p>
            Registra las páginas que visitás, de dónde viniste, tu país, el navegador, el sistema operativo y
            el tipo de dispositivo que usás, cuánto tiempo permanecés en el sitio, la velocidad con la que
            cargan las páginas y los errores que ocurren. También registra los clics que hacés.
          </p>
          <p>
            Registramos los clics y otras acciones de todas las personas que nos visitan, salvo que tu
            navegador envíe una señal Global Privacy Control.
          </p>
          <p>
            Contamos estadísticas básicas de visita para todas las personas: páginas visitadas, tiempo en
            página, velocidad de carga y errores. Esto no usa cookies y no te identifica.
          </p>
          <p>
            Los datos detallados se conservan durante 90 días. Los resúmenes diarios (cantidades de visitas y
            de páginas vistas, y por cada visita las páginas vistas y el origen) se guardan durante un año.
          </p>
        </Section>

        <Section title="Cookies y almacenamiento local">
          <p>
            Nuestro proveedor de hosting establece una única cookie estrictamente necesaria. Se asegura de que
            cada página que cargás provenga de la misma versión del sitio. No guarda información sobre vos y
            vence en un plazo máximo de 7 días.
          </p>
          <p>
            Si iniciás sesión en el acceso administrativo, el sistema de autenticación guarda en tu navegador
            las cookies de sesión necesarias para mantenerte identificado mientras usás el panel.
          </p>
          <p>
            No usamos cookies publicitarias, de perfilado ni de seguimiento entre sitios. En la página de{" "}
            <Link className="underline" to="/cookies">
              Cookies
            </Link>{" "}
            encontrás el detalle.
          </p>
        </Section>

        <Section title="Servicios externos que intervienen">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="font-semibold text-primary">Lovable</span>: publica y aloja el sitio y aporta
              la medición de visitas descripta arriba.
            </li>
            <li>
              <span className="font-semibold text-primary">Supabase</span>: almacena la información de
              catálogo y solicitudes de reserva y gestiona el inicio de sesión del panel administrativo.
            </li>
            <li>
              <span className="font-semibold text-primary">Google Fonts</span>: al cargar las tipografías del
              sitio desde los servidores de Google, Google recibe la dirección IP del navegador que solicita
              la página.
            </li>
            <li>
              <span className="font-semibold text-primary">WhatsApp (Meta)</span>: si nos escribís por ese
              medio, el contenido y los metadatos de esa conversación quedan en cuenta de Meta, conforme a su
              propia política de privacidad.
            </li>
          </ul>
          <p>No vendemos ni alquilamos tus datos personales.</p>
        </Section>

        <Section title="Cuánto tiempo conservamos los datos">
          <p>
            Las solicitudes de reserva se conservan mientras estén vigentes o exista una relación comercial o
            legal que lo justifique. Después, se eliminan o se anonimizan.
          </p>
        </Section>

        <Section title="Tus derechos">
          <p>
            Podés solicitar acceder a tus datos, corregirlos o pedir su supresión, y oponerte a ciertos
            tratamientos, escribiéndonos a{" "}
            <a className="underline" href={`mailto:${ultimos.contact}`}>{ultimos.contact}</a>. Te responderemos
            sin demora innecesaria.
          </p>
          <p>
            En Argentina, estas garantías se enmarcan en la Ley 25.326 de Protección de los Datos Personales y
            podés acudir a la Agencia de Acceso a la Información Pública.
          </p>
        </Section>

        <Section title="Cambios en este aviso">
          <p>
            Si modificamos la forma en que tratamos los datos, actualizaremos esta página y su fecha de última
            actualización.
          </p>
        </Section>
      </article>
    </>
  );
}
