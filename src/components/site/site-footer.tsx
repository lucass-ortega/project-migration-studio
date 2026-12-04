import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Logo } from "./logo";
import { NAV_ITEMS } from "./site-navigation";

function LuminaSpark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c.9 7.1 5 11.1 12 12-7 .9-11.1 5-12 12-.9-7-5-11.1-12-12C7 11.1 11.1 7.1 12 0Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-8 text-sm">
        <Link to="/" aria-label="Del Valle Rent a Car — Inicio">
          <Logo light />
        </Link>
        <div className="flex gap-2">
          <MapPin className="h-4 w-4 shrink-0" />
          <div>
            General Roca, Río Negro
            <br />
            Alto Valle, Patagonia
          </div>
        </div>
        <div className="space-y-1">
          <a href="tel:+5492985085908" className="flex gap-2 hover:text-accent">
            <Phone className="h-4 w-4 shrink-0" />
            +54 9 2985 08-5908
          </a>
          <a
            href="https://wa.me/5492985085908"
            target="_blank"
            rel="noreferrer"
            className="flex gap-2 hover:text-accent"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            +54 9 2985 08-5908
          </a>
        </div>
        <a href="mailto:delvallerentacar23@gmail.com" className="flex gap-2 hover:text-accent">
          <Mail className="h-4 w-4 shrink-0" />
          delvallerentacar23@gmail.com
        </a>
        <nav className="flex flex-wrap gap-5" aria-label="Navegación del pie de página">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/login" className="text-xs text-primary-foreground/60 hover:text-accent">
          Acceso administrativo
        </Link>
        <div className="flex gap-3" aria-label="Redes sociales">
          <a
            href="https://www.instagram.com/delvallerentacar23/?hl=es"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram de Del Valle Rent a Car"
            className="hover:text-accent"
          >
            <Instagram aria-hidden="true" />
          </a>
          <Facebook aria-hidden="true" />
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-primary-foreground/70">
            <span>©{new Date().getFullYear()} Del Valle Rent a Car. Todos los derechos reservados.</span>
            <nav aria-label="Enlaces legales" className="flex flex-wrap items-center gap-x-3">
              <Link to="/cookies" className="underline hover:text-accent">
                Cookies
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/privacidad" className="underline hover:text-accent">
                Políticas de privacidad
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary-foreground/60">Web por</span>
            <LuminaSpark className="h-4 w-4 fill-primary-foreground" />
            <span className="font-display text-sm font-bold tracking-tight text-primary-foreground">
              Lumina Design
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
