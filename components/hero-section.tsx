import Image from "next/image";
import { ChevronDown } from "lucide-react";

const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%2C%20gostaria%20de%20me%20inscrever%20no%20Processo%20Seletivo%20do%20Instituto%20de%20Educa%C3%A7%C3%A3o%20Atual.";

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(135deg, hsl(270 60% 30%) 0%, hsl(270 60% 35%) 40%, hsl(275 55% 40%) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 md:py-24 lg:flex-row lg:gap-12 lg:px-8 lg:py-28">
        {/* TEXT CONTENT */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-4 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 font-sans text-xs font-medium uppercase tracking-widest text-primary-foreground/80">
            Inscrições Abertas 2026
          </span>

          <h1 className="font-heading text-2xl font-extrabold leading-tight text-primary-foreground sm:text-3xl md:text-4xl lg:text-5xl xl:text-[3.25rem]">
            Inscrições Abertas para o{" "}
            <span className="text-gold whitespace-nowrap">
              PROCESSO SELETIVO 2026
            </span>
          </h1>

          <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-primary-foreground/80 sm:mt-6 sm:text-base md:text-lg">
            Quer se tornar professor ou diretor em 2026? Participe da nossa
            seletiva e conquiste sua vaga para atuar na{" "}
            <strong>Rede Municipal!</strong>
          </p>

          {/* BOTÕES — DESKTOP (SEM ALTERAÇÃO) */}
          <div className="mt-6 hidden flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:gap-4 lg:flex">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-heading text-sm font-bold text-accent-foreground shadow-lg transition-all hover:brightness-110 hover:shadow-xl hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-base"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487z" />
              </svg>
              INSCREVER-SE AGORA
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-primary-foreground/5 px-6 py-3 font-heading text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/15 hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-base"
            >
              Saiba Mais
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* IMAGE + MOBILE BUTTONS */}
        <div className="relative flex flex-1 flex-col items-center justify-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm" />
            <div className="relative overflow-hidden rounded-xl shadow-2xl">
              <Image
                src="/imagempricipal.webp"
                alt="Estudante universitaria segurando livros"
                width={480}
                height={560}
                className="h-auto w-60 object-cover sm:w-72 md:w-80 lg:w-96"
                priority
              />
            </div>
          </div>

          {/* BOTÕES — MOBILE (ABAIXO DA IMAGEM + MAIS ESPAÇO) */}
          <div className="mt-8 flex flex-col items-center gap-4 lg:hidden">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-heading text-sm font-bold text-accent-foreground shadow-lg transition-all hover:brightness-110 hover:shadow-xl"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487z" />
              </svg>
              INSCREVER-SE AGORA
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-primary-foreground/5 px-6 py-3 font-heading text-sm font-semibold text-primary-foreground"
            >
              Saiba Mais
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* WAVE */}
      <div className="relative -mb-1">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full"
        >
          <path
            d="M0 120L48 108C96 96 192 72 288 60C384 48 480 48 576 54C672 60 768 72 864 78C960 84 1056 84 1152 78C1248 72 1344 60 1392 54L1440 48V120H0Z"
            fill="hsl(0 0% 100%)"
          />
        </svg>
      </div>
    </section>
  );
}
