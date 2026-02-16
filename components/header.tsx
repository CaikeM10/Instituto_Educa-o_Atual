"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%20vim%20atrav%C3%A9s%20do%20site%20e%20quero%20fazer%20minha%20inscri%C3%A7%C3%A3o%20no%20processo%20seletivo.";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Serviços", href: "#servicos" },
  { label: "Equipe", href: "#equipe" },
  { label: "Organização", href: "#organizacao" },
  { label: "Cidades", href: "#cidades" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/logo_1.png"
            alt="Instituto de Educação Atual"
            className="
    h-14 
    sm:h-16 
    md:h-18 
    w-auto 
    rounded-xl 
    bg-white 
    p-1 
    shadow-sm
  "
          />

          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-heading text-sm font-semibold text-primary">
              Instituto de
            </span>
            <span className="font-heading text-sm font-bold text-primary">
              Educação Atual
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-sans text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-accent px-5 py-2.5 font-heading text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 hover:shadow-lg"
          >
            INSCRIÇÃO
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary lg:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <nav
          className="flex flex-col gap-1 px-4 pb-5 pt-3 sm:px-6"
          style={{
            background:
              "linear-gradient(135deg, hsl(270 60% 30%) 0%, hsl(270 60% 35%) 40%, hsl(275 55% 40%) 100%)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-4 py-3 font-sans text-sm font-medium text-primary-foreground/90 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-lg bg-accent px-5 py-3 text-center font-heading text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
          >
            INSCRIÇÃO
          </a>
        </nav>
      </div>
    </header>
  );
}
