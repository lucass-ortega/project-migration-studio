import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookies | Del Valle Rent a Car" },
      {
        name: "description",
        content:
          "Qué cookies y tecnologías de almacenamiento usa delvallerentacar.net, para qué sirven y cómo podés gestionarlas.",
      },
      { property: "og:title", content: "Cookies | Del Valle Rent a Car" },
      {
        property: "og:description",
        content:
          "Detalle de las cookies de nuestro sitio y de la medición de visitas que no usa cookies.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://delvallerentacar.net/cookies" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://delvallerentacar.net/cookies" }],
  }),
  component: CookiesPage,
});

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

const used = [
  {
    name: "Cookie de hosting",
    kind: "Estrictamente necesaria",
    purpose:
      "Garantiza que todas las páginas que cargás pertenezcan a la misma versión del sitio, para que una actualización en curso no mezcle archivos de versiones distintas.",
    duration: "Vence en un plazo máximo de 7 días.",
  },
  {
    name: "Cookies de sesión del panel",
    kind: "Estrictamente necesarias",
    purpose:
      "Solo se crean si iniciás sesión en el acceso administrativo. Mantienen tu sesión abierta mientras usás el panel.",
    duration: "Mientras dure tu sesión iniciada.",
  },
];

function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow="COOKIES"
        title="Cookies que usa este sitio"
        description="Un resumen claro de lo que se guarda en tu navegador cuando visitás delvallerentacar.net."
      />

      <article className="mx-auto max-w-3xl space-y-8 px-6 py-14">
        <p className="text-sm text-muted-foreground">Última actualización: 4 de diciembre de 2026.</p>

        <Section title="Qué son las cookies">
          <p>
            Son pequeños archivos que un sitio guarda en tu navegador para reconocer tu dispositivo entre
            visitas o para recordar cómo se comporta la página. No todas requieren tu consentimiento: las que
            resultan imprescindibles para que el sitio funcione se consideran estrictamente necesarias.
          </p>
        </Section>

        <Section title="Las cookies de este sitio">
          <div className="space-y-4">
            {used.map((item) => (
              <div key={item.name} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-display text-lg font-bold text-primary">{item.name}</h3>
                <p className="mt-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {item.kind}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.purpose}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.duration}</p>
              </div>
            ))}
          </div>
          <p>
            No usamos cookies publicitarias, de perfilado ni de seguimiento entre sitios, y no mostramos
            anuncios personalizados.
          </p>
        </Section>

        <Section title="Medición de visitas sin cookies">
          <p>
            El sitio cuenta con la medición de visitas de Lovable, la plataforma que lo publica. Esa medición
            no usa cookies y no guarda nada en tu dispositivo: no conserva direcciones IP y no te identifica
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
            el tipo de dispositivo, cuánto tiempo permanecés, la velocidad de carga y los errores. También
            registra los clics que hacés.
          </p>
          <p>
            Registramos los clics y otras acciones de todas las personas que nos visitan, salvo que tu
            navegador envíe una señal Global Privacy Control.
          </p>
          <p>
            Contamos estadísticas básicas de visita para todas las personas: páginas visitadas, tiempo en
            página, velocidad de carga y errores. Esto no usa cookies y no te identifica.
          </p>
        </Section>

        <Section title="Tipografías de Google">
          <p>
            Cuando abrís una página, el navegador solicita las tipografías a los servidores de Google. Para
            poder entregarlas, Google recibe la dirección IP del dispositivo que hace la solicitud.
          </p>
        </Section>

        <Section title="Cómo gestionarlas">
          <p>
            Podés bloquear o borrar las cookies desde la configuración de tu navegador (Chrome, Firefox,
            Safari, Edge). Si bloqueás las cookies estrictamente necesarias, algunas páginas pueden dejar de
            cargarse correctamente y el acceso administrativo no podrá mantener tu sesión abierta.
          </p>
        </Section>

        <Section title="Más información">
          <p>
            Si querés saber más sobre cómo tratamos los datos personales, leé nuestras{" "}
            <Link className="underline" to="/privacidad">
              Políticas de privacidad
            </Link>
            . Para cualquier consulta, escribinos a{" "}
            <a className="underline" href="mailto:delvallerentacar23@gmail.com">
              delvallerentacar23@gmail.com
            </a>
            .
          </p>
        </Section>
      </article>
    </>
  );
}
