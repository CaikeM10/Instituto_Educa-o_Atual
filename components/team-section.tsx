import Image from "next/image";
import { GraduationCap, Briefcase } from "lucide-react";

const team = [
  {
    name: "Prof. Reginaldo Furtado",
    role: "Diretor Pedagógico",
    image: "/imagem3.webp",
    education: [
      "Letras – Português (UESPI)",
      "Especialista em Gestão, Coordenação e Supervisão Escolar",
      "Especialista em Linguística",
      "Especialista em Neuropsicopedagogia Clínica e Institucional",
    ],
    experience: [
      "Professor do Estado do Piauí",
      "Professor da Prefeitura de Buriti dos Montes",
      "Professor da UESPI (Campus Castelo)",
      "Professor da UERR",
      "Professor da FAMEP, FAEPI, FAFIBE e MALTA",
    ],
    highlight:
      "Diretor Pedagógico do Instituto de Educação Atual, com sólida atuação acadêmica e ampla experiência na formação de educadores.",
  },
  {
    name: "Marlos Breno",
    role: "Diretor Jurídico",
    image: "/marlos.jpeg",
    education: [
      "Advogado – OAB/PI nº 17.157",
      "Bacharel em Direito – UNIFSA",
      "Especialista em Docência do Ensino Superior – ISEPRO",
    ],
    experience: [
      "Atuação jurídica em instituições educacionais",
      "Apoio legal e normativo em processos seletivos públicos",
    ],
    highlight:
      "Responsável pela segurança jurídica e conformidade legal dos processos seletivos do Instituto.",
  },
];

export default function TeamSection() {
  return (
    <section id="equipe" className="bg-secondary py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-red-600/10 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-red-600">
            Quem Somos
          </span>

          <h2 className="font-heading text-2xl font-bold text-secondary-foreground sm:text-3xl md:text-4xl">
            Conheça a Nossa Equipe
          </h2>

          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Liderança experiente, qualificada e comprometida com a excelência
            dos processos seletivos educacionais.
          </p>
        </div>

        {/* Cards */}
        <div className="grid justify-center gap-8 md:grid-cols-2">
          {team.map((member) => (
            <div
              key={member.name}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {member.name}
                </h3>

                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-red-600">
                  {member.role}
                </p>

                {/* Destaque institucional */}
                <p className="mt-3 text-sm text-muted-foreground">
                  {member.highlight}
                </p>

                {/* Formação */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <GraduationCap className="h-4 w-4 text-red-600" />
                    Formação Acadêmica
                  </div>

                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {member.education.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Atuação */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Briefcase className="h-4 w-4 text-red-600" />
                    Atuação Profissional
                  </div>

                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {member.experience.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Mobile resumo */}
                <p className="mt-4 block text-xs text-muted-foreground sm:hidden">
                  Currículo resumido para melhor leitura em dispositivos móveis.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
