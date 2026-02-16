import Image from "next/image";

const team = [
  {
    name: "Marlos Breno",
    role: "Advogado -OAB/PI, sob o nº 17.157;",
    description:
      "Bacharel em Direito pela UNIFSA – Centro Universitário Santo Agostinho",

    image: "/marlos.jpeg",
  },
  {
    name: "Carlos Eduardo Lima",
    role: "Coordenador de Processos",
    description:
      "Especialista em logística e organização de concursos públicos, garantindo eficiência e transparência em cada etapa.",
    image: "/images/team-carlos.jpg",
  },
];

export default function TeamSection() {
  return (
    <section id="equipe" className="relative">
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
            {/* CAIXINHA APLICADA AQUI */}
            <span className="mb-3 inline-block rounded-full bg-red-600/10 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-red-600">
              Quem Somos?
            </span>

            <h2 className="font-heading text-2xl font-bold text-secondary-foreground sm:text-3xl md:text-4xl text-balance">
              Conheça a Nossa Equipe
            </h2>

            <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
              Profissionais dedicados e experientes que fazem a diferença na
              educação brasileira.
            </p>
          </div>

          {/* Team Grid — CENTRALIZADO */}
          <div className="grid justify-center gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {team.map((member) => (
              <div
                key={member.name}
                className="group max-w-md overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`Foto de ${member.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
                </div>

                <div className="p-5 sm:p-6 text-center">
                  <h3 className="font-heading text-base font-semibold text-card-foreground sm:text-lg">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-wider text-accent">
                    {member.role}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                    {member.description}
                  </p>
                </div>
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
  );
}
