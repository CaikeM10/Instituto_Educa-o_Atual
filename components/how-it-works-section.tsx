import { ClipboardList, MessageCircle, BookOpen } from "lucide-react";

const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%2C%20gostaria%20de%20me%20inscrever%20no%20Processo%20Seletivo%20do%20Instituto%20de%20Educa%C3%A7%C3%A3o%20Atual.";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Inscrição Online",
    description:
      "Realize sua inscrição de forma simples e rápida diretamente pelo nosso canal oficial de atendimento.",
  },
  {
    icon: MessageCircle,
    number: "02",
    title: "Formação",
    description: "Te ajudamos com cursos preparatórios e certificações.",
  },
  {
    icon: BookOpen,
    number: "03",
    title: "Orientações Oficiais",
    description:
      "Receba o material de apoio e as instruções detalhadas sobre o processo seletivo e as etapas seguintes.",
  },
  {
    icon: BookOpen,
    number: "04",
    title: "Aprovação",
    description:
      "Passe na nossa seletiva e vá pronto(a) para atuar na Rede Municipal.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="bg-background py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="mb-3 inline-block rounded-full bg-red-600/10 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-red-600">
            Passo a Passo
          </span>

          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            Como Funciona o{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#F5D77A] to-[#D4AF37] bg-clip-text text-transparent">
              Processo Seletivo 2026?
            </span>
          </h2>

          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Seguimos um processo claro e organizado para garantir a melhor
            experiência aos nossos candidatos.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl bg-red-600 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20 text-white">
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="text-2xl font-bold text-white/50">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-2 text-lg font-semibold text-white">
                {step.title}
              </h3>

              <p className="text-sm text-white/90">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              rounded-lg px-10 py-4
              font-heading text-base font-bold text-white
              shadow-lg transition-all
              hover:shadow-xl hover:-translate-y-0.5
              bg-gradient-to-r from-[#D4AF37] via-[#F5D77A] to-[#D4AF37]
              bg-[length:200%_200%] animate-subtle-gradient
            "
          >
            {/* SVG WHATSAPP — MANTIDO */}
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
            </svg>
            QUERO ME INSCREVER AGORA
          </a>
        </div>
      </div>
    </section>
  );
}
