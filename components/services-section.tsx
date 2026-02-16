import { GraduationCap, Headphones, BookOpen } from "lucide-react";

const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20do%20Instituto%20de%20Educa%C3%A7%C3%A3o%20Atual.";

const services = [
  {
    icon: GraduationCap,
    title: "Seleção de Professores",
    description:
      "Recrutamento e selecao de docentes qualificados para redes municipais e estaduais de ensino.",
  },
  {
    icon: GraduationCap,
    title: "Seleção de Diretores",
    description:
      "Analise de desempenho e diagnostico educacional para melhoria continua da qualidade de ensino.",
  },
  {
    icon: Headphones,
    title: "Formação Continuada",
    description:
      "Suporte tecnico e orientacao para gestores na implementacao de politicas educacionais eficazes.",
  },
  {
    icon: BookOpen,
    title: "Consultória Educacional",
    description:
      "Criacao de instrumentos avaliativos alinhados a BNCC e as diretrizes curriculares nacionais.",
  },
];

export default function ServicesSection() {
  return (
    <section id="servicos" className="bg-background py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="mb-3 inline-block rounded-full bg-red-100 px-4 py-1.5 font-sans text-sm font-semibold uppercase tracking-widest text-red-600">
            O que Fazemos
          </span>
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl text-balance">
            Nossos Serviços
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
            Oferecemos soluções completas em processos seletivos e consultoria
            educacional para municípios de todo o Brasil.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex flex-col rounded-2xl bg-red-600 p-6 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 sm:h-14 sm:w-14">
                <service.icon className="h-6 w-6 text-white sm:h-7 sm:w-7" />
              </div>

              <h3 className="mb-2 font-heading text-lg font-semibold">
                {service.title}
              </h3>

              <p className="mb-6 flex-1 font-sans text-sm leading-relaxed text-white/90">
                {service.description}
              </p>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-heading text-sm font-semibold text-red-600 transition-all hover:bg-white/90"
              >
                Saiba Mais
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
