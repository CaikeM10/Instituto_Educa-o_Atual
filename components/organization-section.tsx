import { ShieldCheck, BarChart3, FolderCheck } from "lucide-react"

const cards = [
  {
    icon: ShieldCheck,
    title: "Organizacao dos Processos",
    description:
      "Cada etapa do processo seletivo e cuidadosamente planejada e executada com rigor institucional, garantindo transparencia e seguranca para todos os participantes.",
  },
  {
    icon: BarChart3,
    title: "Padronizacao das Avaliacoes",
    description:
      "As avaliacoes seguem criterios padronizados e revisados por profissionais qualificados, assegurando igualdade de condicoes e imparcialidade nos resultados.",
  },
  {
    icon: FolderCheck,
    title: "Consolidacao das Informacoes",
    description:
      "Todas as informacoes sao consolidadas de forma responsavel e acessivel, permitindo que cada candidato acompanhe seu progresso com clareza e confianca.",
  },
]

export default function OrganizationSection() {
  return (
    <section id="organizacao" className="relative">
      {/* Wave Top */}
      <div className="relative -mb-1">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0L60 8C120 16 240 32 360 40C480 48 600 48 720 40C840 32 960 16 1080 12C1200 8 1320 16 1380 20L1440 24V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V0Z"
            fill="hsl(260 5% 96%)"
          />
        </svg>
      </div>

      <div className="bg-secondary py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <span className="mb-3 inline-block font-sans text-sm font-semibold uppercase tracking-widest text-accent">
              Credibilidade
            </span>
            <h2 className="font-heading text-2xl font-bold text-secondary-foreground sm:text-3xl md:text-4xl text-balance">
              {"Organizacao e Tecnologia Aplicada"}
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
              {"Atuamos com responsabilidade e compromisso para entregar processos seletivos organizados e confiaveis."}
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-5 sm:gap-6 md:grid-cols-3 md:gap-8">
            {cards.map((card) => (
              <div
                key={card.title}
                className="group rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <card.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 font-heading text-xl font-semibold text-card-foreground">
                  {card.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="relative -mt-1">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L60 72C120 64 240 48 360 40C480 32 600 32 720 40C840 48 960 64 1080 68C1200 72 1320 64 1380 60L1440 56V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V80Z"
            fill="hsl(260 5% 96%)"
          />
        </svg>
      </div>
    </section>
  )
}
