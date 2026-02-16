import Image from "next/image";

const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20Instituto%20de%20Educa%C3%A7%C3%A3o%20Atual.";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Organizacao", href: "#organizacao" },
  { label: "Cidades", href: "#cidades" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Logo & Description */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white">
                <Image
                  src="/logo_1.png"
                  alt="Instituto de Educação Atual"
                  fill
                  className="object-contain p-1"
                  priority
                />
              </div>

              <div>
                <p className="font-heading text-sm font-bold leading-tight text-background">
                  Instituto de
                </p>
                <p className="font-heading text-sm font-bold leading-tight text-background">
                  Educacao Atual
                </p>
              </div>
            </div>

            <p className="font-sans text-sm leading-relaxed text-background/60">
              Referência em processos seletivos organizados com transparência e
              compromisso com a educação de qualidade.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-background/80">
              Navegação
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm text-background/60 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-background/80">
              Contato
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-background/60 transition-colors hover:text-accent"
              >
                WhatsApp
              </a>

              <a
                href="mailto:institutoatual@gmail.com"
                className="font-sans text-sm text-background/60 transition-colors hover:text-accent"
              >
                institutoatual@gmail.com
              </a>

              <a
                href="https://instagram.com/institutoeducacaoatual"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-background/60 transition-colors hover:text-accent"
              >
                @institutoeducacaoatual
              </a>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-background/80">
              Endereço
            </h4>
            <p className="font-sans text-sm leading-relaxed text-background/60">
              Rua Furtado Jales, 228 – Sala 01
              <br />
              Centro – CEP 64345-000
              <br />
              Buriti dos Montes / PI
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center gap-2 border-t border-background/10 pt-8 text-center">
          <p className="font-sans text-xs text-background/40">
            © {currentYear} Instituto de Educacao Atual. Todos os direitos
            reservados.
          </p>
          <p className="font-sans text-xs text-background/40">
            Desenvolvido por{" "}
            <a
              href="https://caikemarinho.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/60 underline underline-offset-2 transition-colors hover:text-accent"
            >
              Caike Marinho
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
