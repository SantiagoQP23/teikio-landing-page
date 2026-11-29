import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  FlaskConical,
  Info,
  MessageCircle,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  playStoreLink,
  playTestingLink,
  testersGroupLink,
  whatsappLink,
} from "@/components/landing/links";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";

const title = "Prueba Teikio antes que nadie | Teikio";
const description =
  "Únete al programa de testers de Teikio, nuestra aplicación para gestionar restaurantes, en tres pasos.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/testers",
  },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: "https://teikio.com/testers",
    siteName: "Teikio",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const steps = [
  {
    Icon: Users,
    title: "Únete a nuestro grupo de Google",
    action: "Unirme al grupo",
    href: testersGroupLink,
  },
  {
    Icon: FlaskConical,
    title: "Accede al enlace de prueba de Google Play",
    action: "Activar la prueba",
    href: playTestingLink,
  },
  {
    Icon: Download,
    title: "Descarga Teikio y comienza a probarla",
    action: "Descargar en Google Play",
    href: playStoreLink,
  },
];

export default function Testers() {
  return (
    <div className="min-h-screen">
      <SiteHeader>
        <Link
          href="/"
          className="text-sm text-on-surface-variant hover:text-foreground"
        >
          Volver al inicio
        </Link>
      </SiteHeader>

      <main className="mx-auto max-w-2xl px-6 pt-12 pb-20 sm:pt-16">
        <p className="text-sm tracking-[0.5px] text-muted-text uppercase">
          Programa de testers
        </p>
        <h1 className="mt-2 text-[30px] leading-tight font-semibold sm:text-[40px]">
          ¡Hola! 👋
        </h1>
        <p className="mt-4 text-[17px] font-normal text-on-surface-variant">
          Estamos invitándote a participar en las pruebas de Teikio, nuestra
          aplicación para gestionar restaurantes.
        </p>
        <p className="mt-3 text-[17px] font-normal text-on-surface-variant">
          Para unirte al programa de testers, sigue estos pasos:
        </p>

        <ol className="mt-8 flex flex-col gap-4">
          {steps.map(({ Icon, title, action, href }, index) => (
            <li key={href} className="rounded-md bg-surface-container-low p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex size-11 items-center justify-center rounded-md bg-secondary text-on-secondary">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold text-muted-text">
                  Paso {index + 1}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <Button
                asChild
                variant={index === 0 ? "default" : "outline"}
                className="mt-4 w-full sm:w-auto"
              >
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {action}
                  <ArrowUpRight strokeWidth={1.75} />
                </a>
              </Button>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex gap-3 rounded-md border border-divider p-5 text-[15px] font-normal text-on-surface-variant">
          <Info className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
          <p>
            Usa la misma cuenta de Google en los tres pasos. Si Play Store dice
            que la app no está disponible, espera unos minutos y vuelve a abrir
            el enlace del paso 2.
          </p>
        </div>

        <div className="mt-12 rounded-md bg-surface px-6 py-10 text-center sm:px-8">
          <p className="text-[22px] leading-tight font-semibold sm:text-[26px]">
            ¡Tu feedback nos ayudará muchísimo a mejorar Teikio! 🚀
          </p>
          <p className="mx-auto mt-3 max-w-[32em] font-normal text-on-surface-variant">
            ¿Tienes dudas o algo no funciona? Escríbenos.
          </p>
          <Button asChild variant="outline" size="lg" className="mt-6">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle strokeWidth={1.75} />
              Escríbenos por WhatsApp
            </a>
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
